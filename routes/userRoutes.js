
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

import User from "../models/User.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// ==============================
// User Registration API
// ==============================
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      !name.trim() ||
      !email.trim() ||
      typeof password !== "string" ||
      !password
    ) {
      return res.status(400).json({
        message: "Please fill all fields",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
    });

    await newUser.save();

    return res.status(201).json({
      message: "User registered successfully!",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        isActive: newUser.isActive,
      },
    });

  } catch (error) {
    console.error("Registration Error:", error);

    return res.status(500).json({
      message: "Registration failed",
      error: error.message,
    });
  }
});


// ==============================
// User Login API
// ==============================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      typeof email !== "string" ||
      !email.trim() ||
      typeof password !== "string" ||
      !password
    ) {
      return res.status(400).json({
        message: "Please enter email and password",
      });
    }

    // Check MongoDB connection
    if (mongoose.connection.readyState !== 1) {
      console.error(
        "MongoDB is not connected. ReadyState:",
        mongoose.connection.readyState
      );

      return res.status(503).json({
        message: "Database connection unavailable",
      });
    }

    // Find user
    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // Check account status
    if (user.isActive === false) {
      return res.status(403).json({
        message: "Your account is inactive",
      });
    }

    // Compare password
    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // Check JWT Secret
    if (!process.env.JWT_SECRET) {
      console.error("JWT_SECRET is missing in .env file");

      return res.status(500).json({
        message: "Server configuration error",
      });
    }

    // Generate JWT Token
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.status(200).json({
      message: "Login successful!",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
      },
    });

  } catch (error) {
    console.error("Login Error:", error);

    return res.status(500).json({
      message: "Login failed",
      error: error.message,
    });
  }
});


// ==============================
// Add New User API (Admin Only)
// ==============================
router.post("/", authMiddleware, async (req, res) => {
  try {
    const currentUser = await User.findById(req.user.id);

    if (!currentUser) {
      return res.status(401).json({
        message: "User authentication failed",
      });
    }

    if (currentUser.role !== "admin") {
      return res.status(403).json({
        message: "Only admin can add users",
      });
    }

    const { name, email, password } = req.body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof email !== "string" ||
      !email.trim() ||
      typeof password !== "string" ||
      password.length < 6
    ) {
      return res.status(400).json({
        message:
          "Please enter valid name, email and password (minimum 6 characters)",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
    });

    await newUser.save();

    return res.status(201).json({
      message: "User added successfully!",
      user: {
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        isActive: newUser.isActive,
        createdAt: newUser.createdAt,
      },
    });

  } catch (error) {
    console.error("Add User Error:", error);

    return res.status(500).json({
      message: "Failed to add user",
      error: error.message,
    });
  }
});


// ==============================
// Get All Users API
// ==============================
router.get("/", authMiddleware, async (req, res) => {
  try {
    const users = await User.find().select("-password");

    return res.status(200).json({
      message: "Users retrieved successfully!",
      count: users.length,
      users,
    });

  } catch (error) {
    console.error("Get Users Error:", error);

    return res.status(500).json({
      message: "Failed to retrieve users",
      error: error.message,
    });
  }
});


// ==============================
// User Statistics API
// ==============================
router.get("/stats", authMiddleware, async (req, res) => {
  try {

    // Total Users
    const totalUsers = await User.countDocuments();

    // Active Users
    // Includes users whose isActive field is true or missing
    const activeUsers = await User.countDocuments({
      $or: [
        { isActive: true },
        { isActive: { $exists: false } },
      ],
    });

    // Inactive Users
    const inactiveUsers = await User.countDocuments({
      isActive: false,
    });

    // Admin Users
    const adminUsers = await User.countDocuments({
      role: "admin",
    });

    return res.status(200).json({
      message: "User statistics retrieved successfully!",
      totalUsers,
      activeUsers,
      inactiveUsers,
      adminUsers,
    });

  } catch (error) {
    console.error("Statistics Error:", error);

    return res.status(500).json({
      message: "Failed to retrieve user statistics",
      error: error.message,
    });
  }
});


// ==============================
// Get Single User API
// ==============================
router.get("/:id", authMiddleware, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid user ID",
      });
    }

    const user = await User.findById(req.params.id)
      .select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      message: "User retrieved successfully!",
      user,
    });

  } catch (error) {
    console.error("Get Single User Error:", error);

    return res.status(500).json({
      message: "Failed to retrieve user",
      error: error.message,
    });
  }
});


// ==============================
// Update User API
// ==============================
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid user ID",
      });
    }

    const { name, email } = req.body;

    const updateData = {};

    if (typeof name === "string" && name.trim()) {
      updateData.name = name.trim();
    }

    if (typeof email === "string" && email.trim()) {
      updateData.email = email.trim().toLowerCase();
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        message: "Please provide name or email to update",
      });
    }

    if (updateData.email) {
      const existingUser = await User.findOne({
        email: updateData.email,
        _id: { $ne: req.params.id },
      });

      if (existingUser) {
        return res.status(409).json({
          message: "Email already registered",
        });
      }
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      message: "User updated successfully!",
      user: updatedUser,
    });

  } catch (error) {
    console.error("Update User Error:", error);

    return res.status(500).json({
      message: "Failed to update user",
      error: error.message,
    });
  }
});


// ==============================
// Delete User API (Admin Only)
// ==============================
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid user ID",
      });
    }

    const currentUser = await User.findById(req.user.id);

    if (!currentUser) {
      return res.status(401).json({
        message: "User authentication failed",
      });
    }

    if (currentUser.role !== "admin") {
      return res.status(403).json({
        message: "Only admin can delete users",
      });
    }

    if (String(currentUser._id) === String(req.params.id)) {
      return res.status(403).json({
        message: "You cannot delete your own account",
      });
    }

    const deletedUser = await User.findByIdAndDelete(
      req.params.id
    );

    if (!deletedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      message: "User deleted successfully!",
    });

  } catch (error) {
    console.error("Delete User Error:", error);

    return res.status(500).json({
      message: "Failed to delete user",
      error: error.message,
    });
  }
});

export default router;
