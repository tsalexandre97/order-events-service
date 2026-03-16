const express = require('express');
const ordersRouter = require('./routes/orders');

const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/orders', ordersRouter);

module.exports = app;