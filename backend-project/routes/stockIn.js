const router = require('express').Router();
const db = require('../config/db');
const auth = require('../middleware/auth');
router.use(auth);

router.get('/', async (req, res) => {
  const [rows] = await db.query(`
    SELECT si.*, sp.Name AS SparePartName, sp.Category, sp.UnitPrice
    FROM Stock_In si JOIN Spare_Part sp ON sp.id = si.spare_part_id
    ORDER BY si.id DESC`);
  res.json(rows);
});

router.post('/', async (req, res) => {
  const conn = await db.getConnection();
  try {
    const { spare_part_id, StockInQuantity, StockInDate } = req.body;
    await conn.beginTransaction();
    await conn.query(
      'INSERT INTO Stock_In (spare_part_id, StockInQuantity, StockInDate) VALUES (?,?,?)',
      [spare_part_id, StockInQuantity, StockInDate]
    );
    await conn.query(
      'UPDATE Spare_Part SET Quantity = Quantity + ?, TotalPrice = (Quantity + ?) * UnitPrice WHERE id = ?',
      [StockInQuantity, StockInQuantity, spare_part_id]
    );
    await conn.commit();
    res.json({ message: 'Stock In recorded' });
  } catch (e) {
    await conn.rollback();
    res.status(500).json({ message: e.message });
  } finally { conn.release(); }
});

module.exports = router;
