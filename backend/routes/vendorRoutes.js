const express = require('express');
const router = express.Router();
const { protect, vendor } = require('../middleware/authMiddleware');
const { 
  getVendorStats, 
  getRecentOrders, 
  getVendorAnalytics 
} = require('../controllers/vendorController');

// All routes here require the user to be logged in and be an approved vendor
// These routes handle the logic for calculating platform fees and vendor net earnings (85%)
router.get('/stats', protect, vendor, getVendorStats);
router.get('/recent-orders', protect, vendor, getRecentOrders);
router.get('/analytics', protect, vendor, getVendorAnalytics);

module.exports = router;