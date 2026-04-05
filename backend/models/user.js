const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
    trim: true
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    // Password is not required for Google Auth users
    required: function() {
      return !this.googleId;
    }
  },
  profilePic: {
    type: String,
    default: "https://res.cloudinary.com/dgnx1slnb/image/upload/v1/default-avatar.png"
  },
  googleId: {
    type: String,
    default: null
  },
  role: {
    type: String,
    // Added 'pending_vendor' to allow the restricted dashboard state
    enum: ['user', 'pending_vendor', 'vendor', 'admin'], 
    default: 'user'
  },
  // NEW FIELDS FOR EAGLE EYE APPROVAL SYSTEM
  vendorStatus: {
    type: String,
    enum: ['none', 'pending', 'approved', 'rejected'],
    default: 'none'
  },
  storeName: {
    type: String,
    trim: true,
    default: ""
  },
  // Added to match 'Niche Category' in your frontend form
  storeType: {
    type: String,
    trim: true,
    default: ""
  },
  // Added to match 'Brand Vision' in your frontend form
  storeDescription: {
    type: String,
    trim: true,
    default: ""
  },
  businessEmail: {
    type: String,
    lowercase: true,
    trim: true
  }
}, { 
  timestamps: true 
});

module.exports = mongoose.model('User', userSchema);