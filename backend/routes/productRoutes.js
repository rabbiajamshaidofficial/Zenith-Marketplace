const express = require('express');
const router = express.Router();
const { 
  createProduct, 
  getProducts, 
  getProductById,
  getVendorProducts, 
  updateProduct,
  deleteProduct 
} = require('../controllers/productController');
const { protect, vendor } = require('../middleware/authMiddleware');

// 1. Static Public Routes
router.get('/', getProducts);

// 2. SPECIFIC PROTECTED ROUTES
// Placing this above /:id ensures 'my_inventory' is recognized as a route, not an ID
router.get('/my_inventory', protect, vendor, getVendorProducts);

// 3. GENERIC ID & ACTION ROUTES
router.get('/:id', getProductById); 
router.post('/', protect, vendor, createProduct);
router.put('/:id', protect, vendor, updateProduct);
router.delete('/:id', protect, vendor, deleteProduct);

module.exports = router;