const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, lowercase: true, trim: true },
    country: { type: String, required: true, trim: true, index: true },
    state: { type: String, required: true, trim: true, index: true },
    region: {
      type: String,
      enum: ['India', 'International'],
      required: true,
      index: true,
    },
    category: {
      type: String,
      enum: [
        'Beaches',
        'Mountains',
        'Historical Places',
        'Adventure',
        'Nature',
        'Religious Places',
        'Family Destinations',
      ],
      required: true,
      index: true,
    },
    travelTypes: {
      type: [String],
      default: ['Family Trip', 'Friends Trip', 'Couple Trip', 'Solo Travel'],
    },
    shortDescription: { type: String, required: true },
    overview: { type: String, required: true },
    imageUrl: { type: String, required: true },
    gallery: { type: [String], default: [] },
    estimatedBudget: { type: Number, required: true },
    budgetTier: {
      type: String,
      enum: ['Budget', 'Mid-Range', 'Luxury'],
      default: 'Mid-Range',
    },
    bestTimeToVisit: { type: String, required: true },
    recommendedDays: { type: Number, default: 4 },
    popularAttractions: [
      {
        name: { type: String, required: true },
        description: { type: String, default: '' },
      },
    ],
    estimatedExpenses: {
      stayPerDay: { type: Number, default: 2500 },
      foodPerDay: { type: Number, default: 1000 },
      transportPerDay: { type: Number, default: 800 },
      activitiesPerDay: { type: Number, default: 1200 },
    },
    travelTips: { type: [String], default: [] },
    rating: { type: Number, default: 4.7, min: 1, max: 5 },
    isPopular: { type: Boolean, default: false },
    isTrending: { type: Boolean, default: false },
  },
  { timestamps: true }
);

destinationSchema.pre('save', function (next) {
  if (this.isModified('name') || !this.slug) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
  next();
});

destinationSchema.index({ name: 'text', country: 'text', state: 'text', shortDescription: 'text' });

module.exports = mongoose.model('Destination', destinationSchema);
