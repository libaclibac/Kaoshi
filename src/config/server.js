const express = require('express');
const cors = require('cors');
const connectDB = require('./database');
const requestTypeRoutes = require('../routes/requestTypes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/request-types', requestTypeRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
  await connectDB();
  console.log(`Serveur démarré sur le port ${PORT}`);
});
