const mongoose = require('mongoose');

const diaryEntrySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    trip: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Trip',
      default: null,
    },
    title: {
      type: String,
      required: [true, 'Memory title is required'],
      trim: true,
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    date: {
      type: String,
      required: true,
    },
    mood: {
      type: String,
      enum: ['Amazing', 'Relaxed', 'Adventurous', 'Grateful', 'Inspired'],
      default: 'Amazing',
    },
    story: {
      type: String,
      required: [true, 'Story is required'],
      trim: true,
    },
    highlights: {
      type: [String],
      default: [],
    },
    photoUrl: {
      type: String,
      default:
        'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
    },
    isFavorite: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('DiaryEntry', diaryEntrySchema);
