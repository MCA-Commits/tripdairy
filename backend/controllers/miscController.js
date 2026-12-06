const { Newsletter, ContactMessage } = require('../models/Misc');

// POST /api/newsletter
const subscribeNewsletter = async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
    }

    const existing = await Newsletter.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return res.json({ success: true, message: 'You are already subscribed to TripDiary travel tips!' });
    }

    await Newsletter.create({ email: email.toLowerCase().trim() });
    res.status(201).json({
      success: true,
      message: 'Subscribed! Get ready for weekly travel inspiration and budget guides.',
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/contact
const submitContactMessage = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: 'Please fill in all fields.' });
    }

    await ContactMessage.create({ name, email, subject, message });
    res.status(201).json({
      success: true,
      message: 'Thank you for reaching out! Our TripDiary team will reply shortly.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { subscribeNewsletter, submitContactMessage };
