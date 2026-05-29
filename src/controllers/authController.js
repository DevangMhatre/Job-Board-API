const authService = require("../services/authService");
const catchAsync = require("../utils/catchAsync");

exports.register = catchAsync(async (req, res) => {
  const { name, email, password } = req.body;
  const { user, token } = await authService.register({ name, email, password });

  authService.sendTokenAsCookie(res, token);

  res.status(201).json({
    status: "success",
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});

exports.login = catchAsync(async (req, res) => {
  const { email, password } = req.body;
  const { user, token } = await authService.login({ email, password });

  authService.sendTokenAsCookie(res, token);

  res.status(200).json({
    status: "success",
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});

exports.logout = (req, res) => {
  res.clearCookie("accessToken");
  res.status(200).json({ status: "success", message: "Logged out" });
};

exports.getMe = catchAsync(async (req, res) => {
  res.status(200).json({ status: "success", user: req.user });
});
