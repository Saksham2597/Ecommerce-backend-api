require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const cartRoutes = require('./routes/cart');
const orderRoutes = require('./routes/orders');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);

app.use('/products', productRoutes);

app.use('/cart', cartRoutes);

app.use('/orders', orderRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'UP', timestamp: new Date() });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  
  // Don't leak stack traces in production
  const errorResponse = {
    message: err.message || 'Internal Server Error'
  };

  if (process.env.NODE_ENV !== 'production') {
    errorResponse.stack = err.stack;
  }

  res.status(err.status || 500).json({ error: errorResponse });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});