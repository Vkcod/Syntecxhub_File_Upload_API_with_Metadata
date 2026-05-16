const User = require("../models/User");
const fs = require("fs");
const path = require("path");

// Create User
const createUser = async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: "Name and email are required",
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists with this email",
      });
    }

    const user = await User.create({
      name,
      email,
    });

    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating user",
      error: error.message,
    });
  }
};

// Get All Users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();

    res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      totalUsers: users.length,
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching users",
      error: error.message,
    });
  }
};

// Get Single User
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User fetched successfully",
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching user",
      error: error.message,
    });
  }
};

// Upload Profile Picture
const uploadProfilePicture = async (req, res) => {
  try {
    const userId = req.params.id;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload an image file",
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      // Delete uploaded file if user not found
      fs.unlinkSync(req.file.path);

      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.profilePicture && user.profilePicture.path) {
      const oldImagePath = path.join(__dirname, "..", user.profilePicture.path);

      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }
    }

    const imageUrl = `${process.env.BASE_URL}/uploads/${req.file.filename}`;

    user.profilePicture = {
      filename: req.file.filename,
      path: req.file.path,
      url: imageUrl,
      mimetype: req.file.mimetype,
      size: req.file.size,
    };

    await user.save();

    res.status(200).json({
      success: true,
      message: "Profile picture uploaded successfully",
      data: user.profilePicture,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error uploading profile picture",
      error: error.message,
    });
  }
};

// Update Profile Picture
const updateProfilePicture = async (req, res) => {
  try {
    const userId = req.params.id;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload an image file",
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      fs.unlinkSync(req.file.path);

      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.profilePicture && user.profilePicture.path) {
      const oldImagePath = path.join(__dirname, "..", user.profilePicture.path);

      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }
    }

    const imageUrl = `${process.env.BASE_URL}/uploads/${req.file.filename}`;

    user.profilePicture = {
      filename: req.file.filename,
      path: req.file.path,
      url: imageUrl,
      mimetype: req.file.mimetype,
      size: req.file.size,
    };

    await user.save();

    res.status(200).json({
      success: true,
      message: "Profile picture updated successfully",
      data: user.profilePicture,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating profile picture",
      error: error.message,
    });
  }
};

// Delete Profile Picture
const deleteProfilePicture = async (req, res) => {
  try {
    const userId = req.params.id;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (!user.profilePicture) {
      return res.status(400).json({
        success: false,
        message: "User does not have a profile picture",
      });
    }

    const imagePath = path.join(__dirname, "..", user.profilePicture.path);

    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
    }

    user.profilePicture = null;

    await user.save();

    res.status(200).json({
      success: true,
      message: "Profile picture deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting profile picture",
      error: error.message,
    });
  }
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  uploadProfilePicture,
  updateProfilePicture,
  deleteProfilePicture,
};