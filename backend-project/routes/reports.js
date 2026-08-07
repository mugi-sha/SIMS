const router = require('express').Router();
const db = require('../config/db');
const auth = require('../middleware/auth');
router.use(auth);

// Daily Stock Out report (default today, or ?date=YYYY-MM-DD)
router.get('/stock-out-daily', async (req, res) => {
  const date = req.query.date || new Date().toISOString().slice(0, 10);
  const [rows] = await db.query(`
    SELECT so.id, sp.Name AS SparePartName, sp.Category,
           so.StockOutQuantity, so.StockOutUnitPrice, so.StockOutTotalPrice, so.StockOutDate
    FROM Stock_Out so JOIN Spare_Part sp ON sp.id = so.spare_part_id
    WHERE so.StockOutDate = ?
    ORDER BY so.id DESC`, [date]);
  res.json({ date, rows });
});

// Daily Stock Status: Name, Stored Qty (sum stock_in), StockOut (sum stock_out), Remaining (Spare_Part.Quantity)
router.get('/stock-status', async (req, res) => {
  const date = req.query.date || new Date().toISOString().slice(0, 10);
  const [rows] = await db.query(`
    SELECT sp.id, sp.Name, sp.Category,
      COALESCE((SELECT SUM(StockInQuantity) FROM Stock_In WHERE spare_part_id = sp.id AND StockInDate <= ?), 0) AS StoredQuantity,
      COALESCE((SELECT SUM(StockOutQuantity) FROM Stock_Out WHERE spare_part_id = sp.id AND StockOutDate <= ?), 0) AS StockOut,
      sp.Quantity AS RemainingQuantity
    FROM Spare_Part sp
    ORDER BY sp.Name`, [date, date]);
  res.json({ date, rows });
});

module.exports = router;
