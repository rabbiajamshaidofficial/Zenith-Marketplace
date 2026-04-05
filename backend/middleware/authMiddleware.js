const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect routes for logged-in users
exports.protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Get user from the token and attach to request
      // Password is excluded for security
      req.user = await User.findById(decoded.id).select('-password');
      
      if (!req.user) {
        return res.status(401).json({ success: false, message: 'User not found or account deleted' });
      }

      next();
    } catch (error) {
      console.error("JWT_VERIFICATION_ERROR:", error);
      return res.status(401).json({ success: false, message: 'Not authorized, token failed' });
    }
  }

  // Final check if token was never provided
  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized, no token provided' });
  }
};

// Restrict routes to Admins only
exports.admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ success: false, message: 'Not authorized as an admin' });
  }
};

// Restrict routes to Fully Approved Vendors only
exports.vendor = (req, res, next) => {
  // If the user role is 'pending_vendor', we block them from adding products
  if (req.user && req.user.role === 'vendor') {
    next();
  } else if (req.user && req.user.role === 'pending_vendor') {
    res.status(403).json({ 
      success: false, 
      message: 'Your vendor application is still pending approval. You cannot list products yet.' 
    });
  } else {
    res.status(403).json({ 
      success: false, 
      message: 'Access denied. Only approved vendors can perform this action.' 
    });
  }
};