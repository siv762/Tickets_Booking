import jwt from "jsonwebtoken";
import User from "../models/User.js";

// 🔐 Protect routes (JWT authentication)
const protect = async (req, res, next) => {
  try {
    let token;

    // 1️⃣ Get token from Authorization header
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    // 2️⃣ If token not found
    if (!token) {
      return res.status(401).json({
        message: "Not authorized, token missing"
      });
    }

    // 3️⃣ Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4️⃣ Get user from DB (exclude password)
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({
        message: "User not found"
      });
    }

    // 5️⃣ Attach user to request
    req.user = user;
    next();

  } catch (error) {
    console.error("Auth error:", error.message);
    res.status(401).json({
      message: "Not authorized, token invalid"
    });
  }
};

// 🔒 Admin-only access
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({
      message: "Admin access only"
    });
  }
};

// ✅ EXPORTS (VERY IMPORTANT)
export default protect;        // default export
export { adminOnly };          // named export
