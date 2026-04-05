const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const { protect } = require('../middleware/authMiddleware');

// Middleware to check if user is admin
const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(401).json({ message: 'Not authorized as an admin' });
  }
};

// @desc    Get Admin Dashboard Stats
// @route   GET /api/admin/stats
router.get('/stats', protect, admin, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const activeVendors = await User.countDocuments({ role: 'vendor' });
    const pendingVendorsCount = await User.countDocuments({ role: 'pending_vendor' });

    res.status(200).json({
      totalUsers,
      activeVendors,
      pendingVendors: pendingVendorsCount
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch stats", error: error.message });
  }
});

// @desc    GET all vendors
// @route   GET /api/admin/pending-vendors
router.get('/pending-vendors', protect, admin, async (req, res) => {
  try {
    const allVendors = await User.find({ 
      role: { $in: ['vendor', 'pending_vendor'] } 
    }).sort({ createdAt: -1 });
    res.json(allVendors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    PUT update vendor status
router.put('/approve-vendor/:id', protect, admin, async (req, res) => {
  try {
    const { status } = req.body;
    const user = await User.findById(req.params.id);
    if (user) {
      if (status === 'approved') {
        user.role = 'vendor';
        user.vendorStatus = 'approved';
      } else {
        user.role = 'user'; 
        user.vendorStatus = 'rejected';
      }
      await user.save();
      res.json({ message: `Vendor ${status}` });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get Global Revenue Data (With 15% Calculation)
// @route   GET /api/admin/revenue
router.get('/revenue', protect, admin, async (req, res) => {
  try {
    const orders = await Order.find();
    
    // 1. Calculate Total Gross Sales
    const totalPlatformSales = orders.reduce((sum, order) => sum + (order.totalAmount || 0), 0);
    
    // 2. Calculate Platform Revenue (15% of every order)
    // We check if platformFee exists; if not, we calculate it on the fly (total * 0.15)
    const totalPlatformRevenue = orders.reduce((sum, order) => {
      const fee = order.platformFee || (order.totalAmount * 0.15);
      return sum + fee;
    }, 0);
    
    const totalOrders = orders.length;

    // 3. Generate Monthly Data for Chart
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    const monthlyDataMap = {};
    months.forEach(m => monthlyDataMap[m] = 0);

    orders.forEach(order => {
      if (order.createdAt) {
        const monthName = months[new Date(order.createdAt).getMonth()];
        const fee = order.platformFee || (order.totalAmount * 0.15);
        monthlyDataMap[monthName] += fee;
      }
    });

    const monthlyData = months.map(m => ({
      month: m,
      amount: monthlyDataMap[m]
    }));

    res.json({
      totalPlatformSales,
      totalPlatformRevenue,
      totalOrders,
      monthlyData
    });
  } catch (error) {
    console.error("Revenue Fetch Error:", error);
    res.status(500).json({ message: "Revenue data error", error: error.message });
  }
});

// @desc    Get All Product Inventory
// @route   GET /api/admin/inventory
router.get('/inventory', protect, admin, async (req, res) => {
  try {
    const products = await Product.find().populate('vendor', 'name storeName');
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Inventory fetch error", error: error.message });
  }
});

module.exports = router;