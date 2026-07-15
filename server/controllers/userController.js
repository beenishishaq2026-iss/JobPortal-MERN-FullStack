const User   = require('../models/User');
const upload = require('../config/multer');

// GET /api/users/profile
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT /api/users/profile
exports.updateProfile = async (req, res) => {
  try {
    const { name, phone, skills, education } = req.body;
    const update = { name, phone, education };
    if (skills) update.skills = Array.isArray(skills) ? skills : skills.split(',').map(s => s.trim());
    if (req.files?.resume)  update.resume = req.files.resume[0].path;
    if (req.files?.avatar)  update.avatar = req.files.avatar[0].path;

    const user = await User.findByIdAndUpdate(req.user.id, update, { new: true }).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/users  (admin only)
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
