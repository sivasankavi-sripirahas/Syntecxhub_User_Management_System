
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

const authMiddleware = async (req, res, next) => {
  try {
    // Get Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        message: "Access denied. Authentication required.",
      });
    }

    // =================================
    // JWT Authentication
    // =================================
    if (authHeader.startsWith("Bearer ")) {
      const token = authHeader.split(" ")[1];

      if (!token) {
        return res.status(401).json({
          message: "JWT token is missing.",
        });
      }

      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET
      );

      req.user = decoded;

      return next();
    }

    // =================================
    // Basic Authentication
    // =================================
    if (authHeader.startsWith("Basic ")) {
      const encodedCredentials = authHeader.split(" ")[1];

      if (!encodedCredentials) {
        return res.status(401).json({
          message: "Basic Authentication credentials are missing.",
        });
      }

      // Decode Base64 credentials
      const credentials = Buffer
        .from(encodedCredentials, "base64")
        .toString("utf-8");

      const separatorIndex = credentials.indexOf(":");

      if (separatorIndex === -1) {
        return res.status(401).json({
          message: "Invalid Basic Authentication credentials.",
        });
      }

      const email = credentials
        .substring(0, separatorIndex)
        .trim()
        .toLowerCase();

      const password = credentials.substring(separatorIndex + 1);

      if (!email || !password) {
        return res.status(401).json({
          message: "Email and password are required.",
        });
      }

      // Find user in MongoDB
      const user = await User.findOne({ email });

      if (!user) {
        return res.status(401).json({
          message: "Invalid email or password.",
        });
      }

      // Check account status
      if (user.isActive === false) {
        return res.status(403).json({
          message: "Your account is inactive.",
        });
      }

      // Compare password with hashed password
      const isMatch = await bcrypt.compare(
        password,
        user.password
      );

      if (!isMatch) {
        return res.status(401).json({
          message: "Invalid email or password.",
        });
      }

      // Store authenticated user ID
      req.user = {
        id: user._id.toString(),
      };

      return next();
    }

    return res.status(401).json({
      message: "Unsupported authentication method.",
    });

  } catch (error) {
    console.error("Authentication Error:", error);

    return res.status(401).json({
      message: "Invalid or expired authentication credentials.",
    });
  }
};

export default authMiddleware;
