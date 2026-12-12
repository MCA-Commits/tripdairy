const DiaryEntry = require('../../models/DiaryEntry');

// GET /api/diary
const getDiaryEntries = async (req, res, next) => {
  try {
    const entries = await DiaryEntry.find({ user: req.user._id })
      .populate('trip', 'tripName destination')
      .sort({ date: -1, createdAt: -1 });
    res.json({ success: true, count: entries.length, entries });
  } catch (error) {
    next(error);
  }
};

// POST /api/diary
const createDiaryEntry = async (req, res, next) => {
  try {
    const { title, location, date, mood, story, highlights, photoUrl, trip } = req.body;
    if (!title || !location || !story) {
      return res.status(400).json({ success: false, message: 'Title, location, and story are required.' });
    }

    const entry = await DiaryEntry.create({
      user: req.user._id,
      trip: trip || null,
      title: title.trim(),
      location: location.trim(),
      date: date || new Date().toISOString().split('T')[0],
      mood: mood || 'Amazing',
      story: story.trim(),
      highlights: Array.isArray(highlights)
        ? highlights
        : typeof highlights === 'string' && highlights.trim()
        ? highlights.split(',').map((h) => h.trim()).filter(Boolean)
        : [],
      photoUrl:
        photoUrl ||
        'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
    });

    res.status(201).json({ success: true, message: 'Memory saved to your Travel Diary!', entry });
  } catch (error) {
    next(error);
  }
};

// PUT /api/diary/:id
const updateDiaryEntry = async (req, res, next) => {
  try {
    const entry = await DiaryEntry.findById(req.params.id);
    if (!entry || entry.user.toString() !== req.user._id.toString()) {
      return res.status(404).json({ success: false, message: 'Diary entry not found.' });
    }

    const fields = ['title', 'location', 'date', 'mood', 'story', 'photoUrl', 'isFavorite'];
    fields.forEach((f) => {
      if (req.body[f] !== undefined) entry[f] = req.body[f];
    });
    if (req.body.highlights !== undefined) {
      entry.highlights = Array.isArray(req.body.highlights)
        ? req.body.highlights
        : req.body.highlights.split(',').map((h) => h.trim()).filter(Boolean);
    }

    await entry.save();
    res.json({ success: true, message: 'Memory updated.', entry });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/diary/:id
const deleteDiaryEntry = async (req, res, next) => {
  try {
    const entry = await DiaryEntry.findById(req.params.id);
    if (!entry || entry.user.toString() !== req.user._id.toString()) {
      return res.status(404).json({ success: false, message: 'Diary entry not found.' });
    }
    await entry.deleteOne();
    res.json({ success: true, message: 'Diary entry deleted.' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDiaryEntries, createDiaryEntry, updateDiaryEntry, deleteDiaryEntry };
