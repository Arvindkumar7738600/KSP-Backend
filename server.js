const express = require('express');
const dotenv = require('dotenv');
const { notFound, errorHandler } = require('./middleware/errorHandler');

// Load env vars
dotenv.config();

// Initialize express
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Initialize DB connection (from config/db.js)
require('./config/db');

// Route files
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const bookingRoutes = require('./routes/booking');
const paymentRoutes = require('./routes/payment');

// Mount routers
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/payments', paymentRoutes);

// Test route
app.get("/api/test", (req, res) => {
  res.json({
    status: "success",
    message: "✅ KisanSevaPlus backend is working!",
    time: new Date()
  });
});

// Basic route to test the server
app.get('/', (req, res) => {
  res.send('Kisan Seva Plus Backend API is running...');
});

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server is running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});