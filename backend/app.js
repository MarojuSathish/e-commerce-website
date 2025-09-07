require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// Import routes
const authRoutes = require('./routes/auth');
const itemRoutes = require('./routes/items');
const cartRoutes = require('./routes/cart');

const app = express();

//Connect to MongoDB
connectDB();

//Middleware
app.use(cors({ origin: 'http://localhost:3000', credentials: true })); 
app.use(express.json());

//Routes
app.use('/api/auth', authRoutes);
app.use('/api/items', itemRoutes);
app.use('/api/cart', cartRoutes);

//Health check route
app.get('/', (req, res) => {
  res.send('API is running 🚀');
});

//404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

//Global error handler
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({ message: 'Server error', error: err.message });
});

//Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
