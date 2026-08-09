const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { authenticate } = require('../middleware/middleware');

const router = express.Router();
const prisma = new PrismaClient();

router.post('/checkout', authenticate, async (req, res, next) => {
  try {
    const userId = req.user.id;

    const cart = await prisma.cart.findUnique({
      where: { userId },
      include: { items: { include: { product: true } } }
    });

    if (!cart || cart.items.length === 0) {
      const err = new Error('Cart is empty');
      err.status = 400;
      throw err;
    }

    const order = await prisma.$transaction(async (tx) => {
      let totalAmount = 0;
      const orderItemsData = [];

      for (const item of cart.items) {
        const product = await tx.product.findUnique({
          where: { id: item.productId }
        });

        if (product.inventoryQty < item.quantity) {
          const err = new Error(`Insufficient stock for ${product.name}`);
          err.status = 400;
          throw err;
        }

        await tx.product.update({
          where: { id: product.id },
          data: { inventoryQty: { decrement: item.quantity } }
        });

        totalAmount += Number(product.price) * item.quantity;

        orderItemsData.push({
          productId: product.id,
          quantity: item.quantity,
          priceAtPurchase: product.price
        });
      }

      const newOrder = await tx.order.create({
        data: {
          userId,
          totalAmount,
          items: { create: orderItemsData }
        }
      });

      await tx.cartItem.deleteMany({ where: { cartId: cart.id } });

      return newOrder;
    });

    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
});

module.exports = router;