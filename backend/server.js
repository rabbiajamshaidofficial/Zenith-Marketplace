const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes'); 
const adminRoutes = require('./routes/adminRoutes'); 
const vendorRoutes = require('./routes/vendorRoutes');

// Load environment variables from .env
dotenv.config();

// Connect to MongoDB Atlas
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// --- ROUTES ---

// 1. Product Management
app.use('/api/products', productRoutes);

// 2. Authentication logic
app.use('/api/auth', authRoutes);

// 3. User & Vendor Profile Actions
app.use('/api/users', authRoutes);

// 4. Admin portal
app.use('/api/admin', adminRoutes); 

// 5. Order Management
app.use('/api/orders', orderRoutes); 

// 6. Vendor Merchant Console - ADDED: Real-time stats & analytics
app.use('/api/vendors', vendorRoutes); 

// Basic health check route
app.get('/', (req, res) => {
  res.send('Zenith Marketplace API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});