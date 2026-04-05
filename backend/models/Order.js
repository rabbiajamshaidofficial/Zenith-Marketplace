const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  userEmail: { type: String, required: true }, 
  customerName: { type: String, required: true }, 
  items: [
    {
      _id: { type: String, required: true },
      name: { type: String, required: true },
      price: { type: Number, required: true },
      quantity: { type: Number, required: true },
      image: { type: String },
      category: { type: String },
      vendor: { type: String, required: true }, // This is the field we use for filtering
      status: { 
        type: String, 
        default: 'Processing',
        enum: ['Processing', 'Shipped', 'Delivered', 'Cancelled']
      }
    }
  ],
  totalAmount: { type: Number, required: true }, // What the buyer paid (Gross)
  platformFee: { type: Number, default: 0 },    // 15% of totalAmount
  vendorRevenue: { type: Number, default: 0 },  // 85% of totalAmount (Net Profit)
  shippingAddress: {
    street: { type: String, required: true },
    city: { type: String, required: true },
    zip: { type: String, required: true }
  },
  status: { 
    type: String, 
    default: 'Processing',
    enum: ['Processing', 'Shipped', 'Delivered', 'Cancelled']
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', OrderSchema);