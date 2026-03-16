const express = require('express');
const { v4: uuid } = require('uuid');
const { publishOrderCreated } = require('../services/orderPublisher');

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { customerName, items } = req.body;

    if (!customerName || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: 'customerName and items are required',
      });
    }

    const order = {
      id: uuid(),
      customerName,
      items,
      createdAt: new Date().toISOString(),
      status: 'CREATED',
    };

    await publishOrderCreated(order);

    return res.status(202).json({
      message: 'Order received and event published',
      order,
    });
  } catch (error) {
    console.error('Error while creating order:', error.message);

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
});

module.exports = router;