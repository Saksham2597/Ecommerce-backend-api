const { z } = require('zod');

// Middleware to validate request body against a schema
const validateResource = (schema) => (req, res, next) => {
  try {
    req.body = schema.parse(req.body);
    next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        error: 'Validation Error',
        details: error.issues.map(err => ({ path: err.path.join('.'), message: err.message }))
      });
    }
    next(error);
  }
};

// --- Schemas ---

const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
});

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

const productSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  description: z.string().optional(),
  price: z.number().positive('Price must be a positive number'),
  inventoryQty: z.number().int().nonnegative('Inventory quantity must be a non-negative integer'),
});

const cartItemSchema = z.object({
  productId: z.number().int().positive('Product ID must be a positive integer'),
  quantity: z.number().int().positive('Quantity must be a positive integer'),
});

module.exports = {
  validateResource,
  registerSchema,
  loginSchema,
  productSchema,
  cartItemSchema
};
