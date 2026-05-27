const jwt = require("jsonwebtoken");
const User = require("../models/User");
const AppError = require("../utils/AppError");

const signToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

const sendTokenAsCookie = (res, token) => {
  res.cookie("accessToken", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 15 * 60 * 1000,
  });
};

exports.register = async ({ name, email, password }) => {
  // Check if user already exist
  const existingUser = await User.findOne({ email });
  if (existingUser) throw new AppError("Email already in use", 400);

  const user = await User.create({ name, email, password });
  const token = signToken(user._id);

  return { user, token };
};

exports.login = async ({ email, password }) => {
  const user = await User.findOne({ email }).select("+password");
  if (!user) throw new AppError("Invalid email or password", 401);

  // Compare password
  const isMatch = await user.comparePassword(password);
  if (!isMatch) throw new AppError("Invalid email or password", 401);

  const token = signToken(user._id);

  return { user, token };
};

// register and login are purely service functions called from outside (e.g. a controller), so inline export is clean. sendTokenAsCookie is a utility likely called in multiple places including within the same layer, hence the named const first.
exports.sendTokenAsCookie = sendTokenAsCookie;
