const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { authenticate } = require('../middleware/middleware');
const { validateResource, cartItemSchema } = require('../middleware/validation');

const router = express.Router();
const prisma = new PrismaClient();

router.post('/', authenticate, validateResource(cartItemSchema), async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;
    const userId = req.user.id;

    let cart = await prisma.cart.findUnique({ where: { userId } });
    
    if (!cart) {
      cart = await prisma.cart.create({ data: { userId } });
    }

    const cartItem = await prisma.cartItem.upsert({
      where: {
        cartId_productId: {
          cartId: cart.id,
          productId: productId
        }
      },
      update: {
        quantity: { increment: quantity }
      },
      create: {
        cartId: cart.id,
        productId,
        quantity
      }
    });

    res.json(cartItem);
  } catch (error) {
    next(error);
  }
});

router.get('/', authenticate, async (req, res, next) => {
  try {
    const userId = req.user.id;
    const cart = await prisma.cart.findUnique({
      where: { userId },
      include: {
        items: {
          include: { product: true }
        }
      }
    });
    res.json(cart);
  } catch (error) {
    next(error);
  }
});

module.exports = router;