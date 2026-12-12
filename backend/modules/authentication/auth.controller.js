const authService = require('./auth.service');

// POST /api/auth/register
const register = async (req, res, next) => {
  try {
    const { token, user } = await authService.registerUser(req.body);
    res.status(201).json({
      success: true,
      message: 'Welcome to TripDiary! Account created successfully.',
      token,
      user,
    });
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({ success: false, message: error.message });
    }
    next(error);
  }
};

// POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const { token, user } = await authService.loginUser(req.body);
    res.json({
      success: true,
      message: `Welcome back, ${user.name}!`,
      token,
      user,
    });
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({ success: false, message: error.message });
    }
    next(error);
  }
};

// GET /api/auth/me
const getMe = async (req, res, next) => {
  try {
    const user = await authService.getUserById(req.user._id);
    res.json({ success: true, user });
  } catch (error) {
    next(error);
  }
};

// PUT /api/auth/profile
const updateProfile = async (req, res, next) => {
  try {
    const updatedUser = await authService.updateUserProfile(req.user._id, req.body);
    res.json({
      success: true,
      message: 'Profile updated successfully.',
      user: updatedUser,
    });
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({ success: false, message: error.message });
    }
    next(error);
  }
};

// POST /api/auth/forgot-password
const forgotPassword = async (req, res, next) => {
  try {
    const resetToken = await authService.createResetToken(req.body.email);
    res.json({
      success: true,
      message: 'Password reset link generated. Use the reset token below to set a new password.',
      resetToken,
      resetUrl: `/reset-password/${resetToken}`,
    });
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({ success: false, message: error.message });
    }
    next(error);
  }
};

// PUT /api/auth/reset-password/:token
const resetPassword = async (req, res, next) => {
  try {
    await authService.resetUserPassword(req.params.token, req.body);
    res.json({
      success: true,
      message: 'Password reset successful. You can now login with your new password.',
    });
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({ success: false, message: error.message });
    }
    next(error);
  }
};

// POST /api/auth/wishlist/:destinationId
const toggleWishlist = async (req, res, next) => {
  try {
    const { added, wishlist } = await authService.toggleUserWishlist(
      req.user._id,
      req.params.destinationId
    );
    res.json({
      success: true,
      added,
      message: added ? 'Destination added to your wishlist!' : 'Destination removed from wishlist.',
      wishlist,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  getMe,
  updateProfile,
  forgotPassword,
  resetPassword,
  toggleWishlist,
};
