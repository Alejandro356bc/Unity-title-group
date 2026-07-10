require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const fs = require('fs');
const path = require('path');
const servicesRouter = require('./routes/services');

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/services', servicesRouter);

app.post('/api/contact', (req, res) => {
  const data = req.body;
  const filePath = path.join(__dirname, 'contacts.json');
  
  let contacts = [];
  if (fs.existsSync(filePath)) {
    try {
      const fileContent = fs.readFileSync(filePath, 'utf8');
      if (fileContent) {
        contacts = JSON.parse(fileContent);
      }
    } catch (e) {
      console.error('Error reading contacts file:', e);
    }
  }
  
  contacts.push({ ...data, timestamp: new Date().toISOString() });
  
  fs.writeFile(filePath, JSON.stringify(contacts, null, 2), (err) => {
    if (err) {
      console.error('Error writing contact file:', err);
      return res.status(500).json({ message: 'Failed to save contact data' });
    }
    res.status(200).json({ message: 'Contact saved successfully' });
  });
});

app.use((req, res) => res.status(404).json({ message: 'Not found' }));

app.listen(PORT, () => console.log(`[server] listening on http://localhost:${PORT}`));
