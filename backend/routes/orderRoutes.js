const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// @desc    Place a new order
// @route   POST /api/orders/place
router.post('/place', async (req, res) => {
  try {
    const { items, totalAmount, shippingAddress, userEmail, customerName } = req.body;

    if (!userEmail) {
      return res.status(400).json({ message: "User email is required to place an order" });
    }
    if (!items || items.length === 0) {
      return res.status(400).json({ message: "No items in order" });
    }
    if (!shippingAddress || !shippingAddress.street || !shippingAddress.city || !shippingAddress.zip) {
      return res.status(400).json({ message: "Shipping address is incomplete. Street, City, and Zip are required." });
    }

    const newOrder = new Order({
      userEmail,
      customerName: customerName || "Customer",
      items,
      totalAmount,
      shippingAddress
    });

    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
  } catch (error) {
    console.error("Order Placement Error:", error);
    res.status(500).json({ 
      message: "Server error while placing order", 
      error: error.message 
    });
  }
});

// @desc    Update status for specific vendor items in an order
// @route   PUT /api/orders/update-status
router.put('/update-status', async (req, res) => {
  try {
    const { orderId, vendorId, status } = req.body;

    // Log the incoming data to debug
    console.log("Updating Status - Order:", orderId, "Vendor:", vendorId, "New Status:", status);

    if (!orderId || !vendorId || !status) {
      return res.status(400).json({ message: "Missing required fields: orderId, vendorId, and status" });
    }

    // Using returnDocument: 'after' to replace deprecated 'new: true'
    const updatedOrder = await Order.findOneAndUpdate(
      { 
        _id: orderId,
        "items.vendor": vendorId 
      },
      { 
        $set: { "items.$[elem].status": status } 
      },
      { 
        arrayFilters: [{ "elem.vendor": vendorId }],
        returnDocument: 'after' 
      }
    );

    if (!updatedOrder) {
      return res.status(404).json({ message: "Order or vendor items not found" });
    }

    res.status(200).json({ message: "Status updated successfully", updatedOrder });
  } catch (error) {
    console.error("Update Status Error:", error);
    res.status(500).json({ message: "Server error updating status", error: error.message });
  }
});

// @desc    Get orders for a specific logged-in customer
// @route   GET /api/orders/user/:email
router.get('/user/:email', async (req, res) => {
  try {
    const orders = await Order.find({ userEmail: req.params.email }).sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error fetching user orders", error: error.message });
  }
});

// @desc    Get orders containing items for a specific vendor
// @route   GET /api/orders/vendor/:vendorId
router.get('/vendor/:vendorId', async (req, res) => {
  try {
    const { vendorId } = req.params;

    if (!vendorId || vendorId === 'undefined') {
      return res.status(400).json({ message: "Valid Vendor ID is required" });
    }

    // Querying the "vendor" field to match your Order schema
    const orders = await Order.find({ 
      "items.vendor": vendorId 
    }).sort({ createdAt: -1 });

    const filteredOrders = orders.map(order => {
      const orderObj = order.toObject();
      
      // Filter items so the vendor only sees their own products
      orderObj.items = orderObj.items.filter(item => 
        String(item.vendor) === String(vendorId)
      );
      
      // Calculate subtotal for this vendor's items
      orderObj.vendorSubtotal = orderObj.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      
      return orderObj;
    });

    res.status(200).json(filteredOrders);
  } catch (error) {
    console.error("Fetch Vendor Orders Error:", error);
    res.status(500).json({ message: "Error fetching vendor orders", error: error.message });
  }
});

// @desc    Get all orders (For Admin use)
// @route   GET /api/orders
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error fetching all orders" });
  }
});

module.exports = router;