import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const isAuthenticated = async (req, res, next) => {
  try {
    const token = req.cookies.accessToken;

    if (!token) {
      const error = new Error("Authentication required.");
      error.statusCode = 401;
      throw error;
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.userId);

    if (!user) {
      const error = new Error("User not found.");
      error.statusCode = 401;
      throw error;
    }

    if (!user.isDeleted || user.deletedAt) {
      const error = new Error("Account is inactive or deleted.");
      error.statusCode = 403;
      throw error;
    }

    req.user = user;

    next();
  } catch (error) {
    next(error);
  }
};