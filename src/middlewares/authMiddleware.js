const jwt = require("jsonwebtoken");
const User = require("../models/User");
const AppError = require("../utils/AppError");
const catchAsync = require("../utils/catchAsync");

// Verify token and attach user to request
exports.protect = catchAsync(async (req, res, next) => {
  // 1. Gets token from cookie
  const token = req.cookies.accessToken;
  if (!token) throw new AppError("You are not logged in", 401);

  // 2. Verify the token
  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  // 3. Check if user still exist (could have been deleted after token issued)
  const user = await User.findById(decoded.id);
  if (!user) throw new AppError("User no longer exists", 401);

  // 4. Attach user to request for downstream use
  req.user = user;
  next();
});

// Restrict to specific roles
exports.restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(new AppError("You do not have permission", 403));
    }
    next();
  };
};
