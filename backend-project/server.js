const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/spare-parts', require('./routes/spareParts'));
app.use('/api/stock-in', require('./routes/stockIn'));
app.use('/api/stock-out', require('./routes/stockOut'));
app.use('/api/reports', require('./routes/reports'));

app.get('/', (req, res) => res.send('SIMS API running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`SIMS backend on http://localhost:${PORT}`));
