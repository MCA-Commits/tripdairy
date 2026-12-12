const crypto = require('crypto');
const User = require('../../models/User');
const generateToken = require('../../utils/generateToken');

const formatAuthUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  profileImage: user.profileImage,
  homeCity: user.homeCity,
  bio: user.bio,
  role: user.role,
  wishlist: user.wishlist,
});

const registerUser = async ({ name, email, phone, password, confirmPassword, profileImage, homeCity }) => {
  if (!name || !email || !phone || !password) {
    const err = new Error('Please fill in all required fields.');
    err.statusCode = 400;
    throw err;
  }

  if (confirmPassword !== undefined && password !== confirmPassword) {
    const err = new Error('Passwords do not match.');
    err.statusCode = 400;
    throw err;
  }

  const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
  if (existingUser) {
    const err = new Error('An account with this email already exists. Please login instead.');
    err.statusCode = 409;
    throw err;
  }

  const user = await User.create({
    name: name.trim(),
    email: email.toLowerCase().trim(),
    phone: phone.trim(),
    password,
    profileImage: profileImage || '',
    homeCity: homeCity || 'India',
  });

  const token = generateToken(user._id, user.role);
  return { token, user: formatAuthUser(user) };
};

const loginUser = async ({ email, password }) => {
  if (!email || !password) {
    const err = new Error('Please enter both email and password.');
    err.statusCode = 400;
    throw err;
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() })
    .select('+password')
    .populate('wishlist');

  if (!user || !(await user.matchPassword(password))) {
    const err = new Error('Invalid email or password.');
    err.statusCode = 401;
    throw err;
  }

  const token = generateToken(user._id, user.role);
  return { token, user: formatAuthUser(user) };
};

const getUserById = async (userId) => {
  return User.findById(userId).populate('wishlist');
};

const updateUserProfile = async (userId, payload) => {
  const { name, phone, profileImage, homeCity, bio, currentPassword, newPassword } = payload;
  const user = await User.findById(userId).select('+password');

  if (!user) {
    const err = new Error('User not found.');
    err.statusCode = 404;
    throw err;
  }

  if (name) user.name = name.trim();
  if (phone) user.phone = phone.trim();
  if (profileImage !== undefined) user.profileImage = profileImage.trim();
  if (homeCity !== undefined) user.homeCity = homeCity.trim();
  if (bio !== undefined) user.bio = bio.trim();

  if (newPassword) {
    if (!currentPassword || !(await user.matchPassword(currentPassword))) {
      const err = new Error('Current password is incorrect.');
      err.statusCode = 400;
      throw err;
    }
    if (newPassword.length < 6) {
      const err = new Error('New password must be at least 6 characters.');
      err.statusCode = 400;
      throw err;
    }
    user.password = newPassword;
  }

  await user.save();
  return User.findById(user._id).populate('wishlist');
};

const createResetToken = async (email) => {
  if (!email) {
    const err = new Error('Please provide your registered email.');
    err.statusCode = 400;
    throw err;
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() });
  if (!user) {
    const err = new Error('No account found with that email address.');
    err.statusCode = 404;
    throw err;
  }

  const resetToken = crypto.randomBytes(20).toString('hex');
  user.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex');
  user.resetPasswordExpire = Date.now() + 30 * 60 * 1000;
  await user.save({ validateBeforeSave: false });

  return resetToken;
};

const resetUserPassword = async (token, { password, confirmPassword }) => {
  if (!password || password.length < 6) {
    const err = new Error('Password must be at least 6 characters.');
    err.statusCode = 400;
    throw err;
  }
  if (confirmPassword !== undefined && password !== confirmPassword) {
    const err = new Error('Passwords do not match.');
    err.statusCode = 400;
    throw err;
  }

  const hashedToken = crypto.createHash('sha256').update(token).digest('hex');
  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpire: { $gt: Date.now() },
  });

  if (!user) {
    const err = new Error('Reset token is invalid or has expired.');
    err.statusCode = 400;
    throw err;
  }

  user.password = password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;
  await user.save();
};

const toggleUserWishlist = async (userId, destinationId) => {
  const user = await User.findById(userId);
  const exists = user.wishlist.some((id) => id.toString() === destinationId);

  if (exists) {
    user.wishlist = user.wishlist.filter((id) => id.toString() !== destinationId);
  } else {
    user.wishlist.push(destinationId);
  }

  await user.save();
  const populatedUser = await User.findById(user._id).populate('wishlist');
  return { added: !exists, wishlist: populatedUser.wishlist };
};

module.exports = {
  registerUser,
  loginUser,
  getUserById,
  updateUserProfile,
  createResetToken,
  resetUserPassword,
  toggleUserWishlist,
};
