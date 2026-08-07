const router = require('express').Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

router.use(auth);

router.get('/', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM Spare_Part ORDER BY id DESC');
  res.json(rows);
});

router.post('/', async (req, res) => {
  try {
    const { Name, Category, Quantity, UnitPrice } = req.body;
    const total = Number(Quantity) * Number(UnitPrice);
    const [r] = await db.query(
      'INSERT INTO Spare_Part (Name, Category, Quantity, UnitPrice, TotalPrice) VALUES (?,?,?,?,?)',
      [Name, Category, Quantity, UnitPrice, total]
    );
    res.json({ id: r.insertId, Name, Category, Quantity, UnitPrice, TotalPrice: total });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

module.exports = router;
