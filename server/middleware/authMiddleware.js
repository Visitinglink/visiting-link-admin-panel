import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Handle admin tokens (created by adminLogin)
      if (decoded.id === 'admin' && decoded.role === 'admin') {
        req.user = {
          id: 'admin',
          username: decoded.username,
          role: 'admin'
        };
        return next();
      }

      // Handle regular user tokens
      req.user = await User.findById(decoded.id).select("-password");
      if (!req.user) {
        return res.status(401).json({ error: "User not found" });
      }
      return next();
    } catch (err) {
      console.error('JWT verification error:', err);
      return res.status(401).json({ error: "Not authorized, token failed" });
    }
  }

  // No token provided
  return res.status(401).json({ error: "Not authorized, no token" });
};

export const optionalAuth = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Handle admin tokens (created by adminLogin)
      if (decoded.id === 'admin' && decoded.role === 'admin') {
        req.user = {
          id: 'admin',
          username: decoded.username,
          role: 'admin'
        };
        return next();
      }

      // Handle regular user tokens
      req.user = await User.findById(decoded.id).select("-password");
      if (!req.user) {
        // If user not found, continue without authentication
        req.user = null;
      }
      return next();
    } catch (err) {
      console.error('JWT verification error:', err);
      // If token is invalid, continue without authentication
      req.user = null;
      return next();
    }
  }

  // No token provided - continue without authentication
  req.user = null;
  next();
};