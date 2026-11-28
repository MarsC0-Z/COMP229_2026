import User from "../models/user.model.js";
import jwt from "jsonwebtoken";
import { expressjwt } from "express-jwt";
import config from "./../../config/config.js";

// POST /auth/signin
const signin = async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (!user) return res.status(401).json({ error: "User not found" });
    if (!user.authenticate(req.body.password)) {
      return res.status(401).json({ error: "Email and password don't match." });
    }
    // The role goes inside the signed token, so the server can trust it later.
    const token = jwt.sign({ _id: user._id, role: user.role }, config.jwtSecret, {
      expiresIn: "1d",
    });
    res.cookie("t", token, { expires: new Date(Date.now() + 86400000), httpOnly: true });
    return res.json({
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    return res.status(401).json({ error: "Could not sign in" });
  }
};

// GET /auth/signout
const signout = (req, res) => {
  res.clearCookie("t");
  return res.status(200).json({ message: "signed out" });
};

// Rejects requests without a valid "Authorization: Bearer <token>" header.
// The decoded token ({ _id, role }) is stored on req.auth.
const requireSignin = expressjwt({
  secret: config.jwtSecret,
  algorithms: ["HS256"],
  requestProperty: "auth",
});

// Use after requireSignin: only admins get through.
const isAdmin = (req, res, next) => {
  if (!req.auth || req.auth.role !== "admin") {
    return res.status(403).json({ error: "Admin access required" });
  }
  next();
};

// Use after requireSignin on /api/users/:userId - a user can manage their own
// account, and an admin can manage any account.
const hasAuthorization = (req, res, next) => {
  const isOwner = req.profile && req.auth && req.profile._id == req.auth._id;
  const admin = req.auth && req.auth.role === "admin";
  if (!isOwner && !admin) {
    return res.status(403).json({ error: "User is not authorized" });
  }
  next();
};

export default { signin, signout, requireSignin, isAdmin, hasAuthorization };
