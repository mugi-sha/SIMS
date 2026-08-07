const router = require('express').Router();
const db = require('../config/db');
const auth = require('../middleware/auth');
router.use(auth);

router.get('/', async (req, res) => {
  const [rows] = await db.query(`
    SELECT so.*, sp.Name AS SparePartName, sp.Category
    FROM Stock_Out so JOIN Spare_Part sp ON sp.id = so.spare_part_id
    ORDER BY so.id DESC`);
  res.json(rows);
});

router.post('/', async (req, res) => {
  const conn = await db.getConnection();
  try {
    const { spare_part_id, StockOutQuantity, StockOutUnitPrice, StockOutDate } = req.body;
    const total = Number(StockOutQuantity) * Number(StockOutUnitPrice);
    await conn.beginTransaction();
    const [sp] = await conn.query('SELECT Quantity FROM Spare_Part WHERE id = ?', [spare_part_id]);
    if (!sp.length) throw new Error('Spare part not found');
    if (sp[0].Quantity < StockOutQuantity) throw new Error('Not enough stock');
    await conn.query(
      'INSERT INTO Stock_Out (spare_part_id, StockOutQuantity, StockOutUnitPrice, StockOutTotalPrice, StockOutDate) VALUES (?,?,?,?,?)',
      [spare_part_id, StockOutQuantity, StockOutUnitPrice, total, StockOutDate]
    );
    await conn.query(
      'UPDATE Spare_Part SET Quantity = Quantity - ?, TotalPrice = (Quantity - ?) * UnitPrice WHERE id = ?',
      [StockOutQuantity, StockOutQuantity, spare_part_id]
    );
    await conn.commit();
    res.json({ message: 'Stock Out recorded' });
  } catch (e) {
    await conn.rollback();
    res.status(400).json({ message: e.message });
  } finally { conn.release(); }
});

router.put('/:id', async (req, res) => {
  const conn = await db.getConnection();
  try {
    const { StockOutQuantity, StockOutUnitPrice, StockOutDate } = req.body;
    const id = req.params.id;
    await conn.beginTransaction();
    const [oldRows] = await conn.query('SELECT * FROM Stock_Out WHERE id = ?', [id]);
    if (!oldRows.length) throw new Error('Not found');
    const old = oldRows[0];
    // restore old qty
    await conn.query('UPDATE Spare_Part SET Quantity = Quantity + ? WHERE id = ?', [old.StockOutQuantity, old.spare_part_id]);
    const [sp] = await conn.query('SELECT Quantity FROM Spare_Part WHERE id = ?', [old.spare_part_id]);
    if (sp[0].Quantity < StockOutQuantity) throw new Error('Not enough stock');
    const total = Number(StockOutQuantity) * Number(StockOutUnitPrice);
    await conn.query(
      'UPDATE Stock_Out SET StockOutQuantity=?, StockOutUnitPrice=?, StockOutTotalPrice=?, StockOutDate=? WHERE id=?',
      [StockOutQuantity, StockOutUnitPrice, total, StockOutDate, id]
    );
    await conn.query(
      'UPDATE Spare_Part SET Quantity = Quantity - ?, TotalPrice = Quantity * UnitPrice WHERE id = ?',
      [StockOutQuantity, old.spare_part_id]
    );
    await conn.commit();
    res.json({ message: 'Updated' });
  } catch (e) {
    await conn.rollback();
    res.status(400).json({ message: e.message });
  } finally { conn.release(); }
});

router.delete('/:id', async (req, res) => {
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();
    const [rows] = await conn.query('SELECT * FROM Stock_Out WHERE id = ?', [req.params.id]);
    if (!rows.length) throw new Error('Not found');
    const old = rows[0];
    await conn.query('UPDATE Spare_Part SET Quantity = Quantity + ?, TotalPrice = (Quantity + ?) * UnitPrice WHERE id = ?',
      [old.StockOutQuantity, old.StockOutQuantity, old.spare_part_id]);
    await conn.query('DELETE FROM Stock_Out WHERE id = ?', [req.params.id]);
    await conn.commit();
    res.json({ message: 'Deleted' });
  } catch (e) {
    await conn.rollback();
    res.status(400).json({ message: e.message });
  } finally { conn.release(); }
});

module.exports = router;
