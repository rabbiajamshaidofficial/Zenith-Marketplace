const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Manual Registration
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ success: false, message: "User already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Hardcoded Admin Check
    const role = email.toLowerCase() === 'admin@zenith.com' ? 'admin' : 'user';

    user = new User({
      name,
      email,
      password: hashedPassword,
      role 
    });

    await user.save();

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        profilePic: user.profilePic,
        vendorStatus: user.vendorStatus
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Manual Login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user || !user.password) {
      return res.status(400).json({ success: false, message: "Invalid Credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: "Invalid Credentials" });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(200).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        profilePic: user.profilePic,
        vendorStatus: user.vendorStatus
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Google Auth Logic
exports.googleAuth = async (req, res) => {
  try {
    const { name, email, profilePic, googleId } = req.body;
    let user = await User.findOne({ email });

    if (!user) {
      const role = email.toLowerCase() === 'admin@zenith.com' ? 'admin' : 'user';
      user = new User({ name, email, profilePic, googleId, role });
      await user.save();
    } else if (!user.googleId) {
      user.googleId = googleId;
      if (profilePic) user.profilePic = profilePic;
      await user.save();
    }

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(200).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        profilePic: user.profilePic,
        role: user.role,
        vendorStatus: user.vendorStatus
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Vendor Application Logic
exports.applyToBeVendor = async (req, res) => {
  try {
    const { storeName, storeType, storeDescription } = req.body;
    const user = await User.findById(req.user._id);
    
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if (user.role === 'pending_vendor' || user.role === 'vendor') {
        return res.status(400).json({ success: false, message: "Application already exists" });
    }

    user.role = 'pending_vendor'; 
    user.vendorStatus = 'pending';
    user.storeName = storeName;
    user.storeType = storeType;
    user.storeDescription = storeDescription;

    await user.save();

    res.status(200).json({
      success: true,
      message: "Application submitted for review",
      user: {
        id: user._id,
        name: user.name,
        role: user.role,
        vendorStatus: user.vendorStatus,
        storeName: user.storeName
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Get All Pending Vendors
exports.getPendingVendors = async (req, res) => {
  try {
    const vendors = await User.find({ role: 'pending_vendor' }).select('-password');
    res.status(200).json(vendors);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Approve or Reject Vendor
exports.approveVendor = async (req, res) => {
  try {
    const { status } = req.body; // Expecting 'approved' or 'rejected'
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if (status === 'approved') {
      user.role = 'vendor';
      user.vendorStatus = 'approved';
    } else {
      user.role = 'user';
      user.vendorStatus = 'rejected';
    }

    await user.save();
    res.status(200).json({ success: true, message: `Vendor ${status} successfully` });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};