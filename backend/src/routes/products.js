const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { authenticate, authorizeAdmin } = require('../middleware/middleware');
const { validateResource, productSchema } = require('../middleware/validation');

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

router.post('/', authenticate, authorizeAdmin, validateResource(productSchema), async (req, res, next) => {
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