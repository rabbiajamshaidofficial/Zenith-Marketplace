const express = require('express');
const router = express.Router();
const { 
  googleAuth, 
  register, 
  login, 
  applyToBeVendor, 
  getPendingVendors, 
  approveVendor 
} = require('../controllers/authController');
const { protect, admin } = require('../middleware/authMiddleware');

// DEBUG CHECK: This prevents the "argument handler must be a function" error
if (!getPendingVendors || !approveVendor) {
  console.error("CRITICAL ERROR: Admin controller functions are undefined. Check your exports in authController.js");
}

// Auth Routes
router.post('/google', googleAuth);
router.post('/register', register);
router.post('/login', login);

// Vendor Application
router.post('/apply-vendor', protect, applyToBeVendor);

// Admin Dashboard Routes
// The error was likely here at line 30
router.get('/pending-vendors', protect, admin, getPendingVendors);
router.put('/approve-vendor/:id', protect, admin, approveVendor);

module.exports = router;