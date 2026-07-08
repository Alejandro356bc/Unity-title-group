require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const servicesRouter = require('./routes/services');

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/services', servicesRouter);

app.use((req, res) => res.status(404).json({ message: 'Not found' }));

app.listen(PORT, () => console.log(`[server] listening on http://localhost:${PORT}`));
