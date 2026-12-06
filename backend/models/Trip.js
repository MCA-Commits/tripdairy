const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  time: { type: String, default: '09:00 AM' },
  attractionName: { type: String, required: true, trim: true },
  description: { type: String, default: '', trim: true },
  estimatedExpense: { type: Number, default: 0, min: 0 },
  category: {
    type: String,
    enum: ['Stay', 'Sightseeing', 'Food', 'Transport', 'Shopping', 'Adventure', 'Other'],
    default: 'Sightseeing',
  },
  notes: { type: String, default: '' },
  completed: { type: Boolean, default: false },
});

const dayPlanSchema = new mongoose.Schema({
  dayNumber: { type: Number, required: true },
  title: { type: String, required: true, trim: true },
  date: { type: String, default: '' },
  activities: [activitySchema],
});

const expenseItemSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  category: {
    type: String,
    enum: ['Accommodation', 'Transport', 'Food & Dining', 'Activities', 'Shopping', 'Other'],
    default: 'Other',
  },
  amount: { type: Number, required: true, min: 0 },
  date: { type: String, default: '' },
  notes: { type: String, default: '' },
});

const tripSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    tripName: {
      type: String,
      required: [true, 'Trip name is required'],
      trim: true,
    },
    destination: {
      type: String,
      required: [true, 'Destination is required'],
      trim: true,
    },
    destinationRef: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Destination',
      default: null,
    },
    startingLocation: {
      type: String,
      required: [true, 'Starting location is required'],
      trim: true,
    },
    startDate: {
      type: String,
      required: [true, 'Start date is required'],
    },
    endDate: {
      type: String,
      required: [true, 'End date is required'],
    },
    travellersCount: {
      type: Number,
      required: true,
      min: 1,
      default: 2,
    },
    travelType: {
      type: String,
      enum: [
        'Solo Travel',
        'Family Trip',
        'Friends Trip',
        'Couple Trip',
        'Adventure Trip',
        'Business Trip',
      ],
      required: true,
      default: 'Family Trip',
    },
    transportationType: {
      type: String,
      enum: ['Flight', 'Train', 'Car / Road Trip', 'Bus', 'Cruise', 'Mixed'],
      default: 'Flight',
    },
    accommodationPreference: {
      type: String,
      enum: ['Hotel', 'Resort', 'Homestay', 'Hostel', 'Villa', 'Camping'],
      default: 'Hotel',
    },
    totalBudget: {
      type: Number,
      required: true,
      min: 0,
      default: 25000,
    },
    description: {
      type: String,
      default: '',
      trim: true,
    },
    status: {
      type: String,
      enum: ['Planning', 'Upcoming', 'Ongoing', 'Completed', 'Cancelled'],
      default: 'Upcoming',
    },
    coverImage: {
      type: String,
      default:
        'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80',
    },
    itinerary: [dayPlanSchema],
    expenses: [expenseItemSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Trip', tripSchema);
