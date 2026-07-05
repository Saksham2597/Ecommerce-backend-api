const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { authenticate, authorizeAdmin } = require('./middleware');

const router = express.Router();
const prisma = new PrismaClient();

router.get('/', async (req, res, next) => {
  try {
    const products = await prisma.product.findMany({
      where: { inventoryQty: { gt: 0 } }
    });
    res.json(products);
  } catch (error) {
    next(error);
  }
});

router.post('/', authenticate, authorizeAdmin, async (req, res, next) => {
  try {
    const { name, description, price, inventoryQty } = req.body;

    const product = await prisma.product.create({
      data: {
        name,
        description,
        price,
        inventoryQty
      }
    });

    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
});

module.exports = router;