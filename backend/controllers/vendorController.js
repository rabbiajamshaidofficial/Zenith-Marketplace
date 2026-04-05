const Order = require('../models/Order');
const Product = require('../models/Product');

// @desc    Get vendor dashboard stats using Vendor ID
// @route   GET /api/vendors/stats
exports.getVendorStats = async (req, res) => {
  try {
    const vendorId = req.user._id.toString();

    // 1. Get Product Count using ObjectId
    const productCount = await Product.countDocuments({ vendor: vendorId });

    // 2. Get Orders where at least one item matches this vendor's ID
    const orders = await Order.find({ 'items.vendor': vendorId });
    
    let totalSales = 0; // Gross amount paid by buyers (100%)
    let totalOrders = 0;

    orders.forEach(order => {
      // Filter items belonging to this specific vendor
      const vendorItems = order.items.filter(item => item.vendor.toString() === vendorId);
      
      if (vendorItems.length > 0) {
        totalOrders++;
        vendorItems.forEach(item => {
          totalSales += (item.price * item.quantity);
        });
      }
    });

    // Calculate the 15% platform fee deduction
    const platformFee = totalSales * 0.15;
    // The 85% that the vendor actually keeps
    const netEarnings = totalSales - platformFee;

    res.json({
      totalSales: totalSales,      // Total Gross
      netEarnings: netEarnings,    // Total Net (85%)
      products: productCount,
      orders: totalOrders
    });
  } catch (error) {
    console.error("VENDOR_ID_STATS_ERROR:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get recent orders for vendor using Vendor ID
// @route   GET /api/vendors/recent-orders
exports.getRecentOrders = async (req, res) => {
  try {
    const vendorId = req.user._id.toString();

    const orders = await Order.find({ 'items.vendor': vendorId })
      .sort({ createdAt: -1 })
      .limit(5);

    const formattedOrders = orders.map(order => {
      // Only sum items belonging to this vendor
      const vendorItems = order.items.filter(item => item.vendor.toString() === vendorId);
      const vendorGrossAmount = vendorItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
      
      // Calculate net for this specific order (85%)
      const vendorNetAmount = vendorGrossAmount * 0.85;

      return {
        _id: order._id,
        customerName: order.customerName || order.userEmail?.split('@')[0],
        totalAmount: vendorGrossAmount, // Gross for this order
        netAmount: vendorNetAmount,     // Net for this order
        status: order.status,
        createdAt: order.createdAt
      };
    });

    res.json(formattedOrders);
  } catch (error) {
    console.error("VENDOR_RECENT_ORDERS_ERROR:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get analytics data for charts using Vendor ID
// @route   GET /api/vendors/analytics
exports.getVendorAnalytics = async (req, res) => {
  try {
    const vendorId = req.user._id.toString();

    // Get orders from the last 7 days
    const orders = await Order.find({
      'items.vendor': vendorId,
      createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
    });

    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const chartData = days.map(day => ({ name: day, sales: 0, earnings: 0 }));

    orders.forEach(order => {
      const date = new Date(order.createdAt);
      const dayName = days[date.getDay()];
      
      // Filter only this vendor's items to get accurate day stats
      const vendorItems = order.items.filter(item => item.vendor.toString() === vendorId);
      const grossAmount = vendorItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
      const netAmount = grossAmount * 0.85;
      
      const dayObj = chartData.find(d => d.name === dayName);
      if (dayObj) {
        dayObj.sales += grossAmount;    // Daily Gross
        dayObj.earnings += netAmount;   // Daily Net
      }
    });

    res.json({ chartData });
  } catch (error) {
    console.error("VENDOR_ANALYTICS_ERROR:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};