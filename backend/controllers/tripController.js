const Trip = require('../models/Trip');
const Destination = require('../models/Destination');

const buildStarterItinerary = (startDate, endDate, destinationName) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) {
    return [
      {
        dayNumber: 1,
        title: 'Day 1 – Arrival',
        date: startDate || '',
        activities: [
          {
            time: '12:00 PM',
            attractionName: `Arrive in ${destinationName} & Hotel Check-in`,
            description: 'Settle into your accommodation and refresh.',
            estimatedExpense: 0,
            category: 'Stay',
          },
        ],
      },
    ];
  }

  const diffDays = Math.min(Math.max(Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1, 1), 14);
  const days = [];

  for (let i = 0; i < diffDays; i++) {
    const dayDate = new Date(start);
    dayDate.setDate(start.getDate() + i);
    const isoDate = dayDate.toISOString().split('T')[0];

    let title = `Day ${i + 1} – Exploration`;
    let activities = [];

    if (i === 0) {
      title = `Day 1 – Arrival`;
      activities = [
        {
          time: '01:00 PM',
          attractionName: 'Hotel / Stay Check-in',
          description: `Check into your accommodation in ${destinationName}.`,
          estimatedExpense: 0,
          category: 'Stay',
        },
        {
          time: '04:30 PM',
          attractionName: 'Local Evening Sightseeing',
          description: 'Take a relaxed walk around nearby viewpoints or local market.',
          estimatedExpense: 500,
          category: 'Sightseeing',
        },
      ];
    } else if (i === diffDays - 1 && diffDays > 1) {
      title = `Day ${i + 1} – Return`;
      activities = [
        {
          time: '08:30 AM',
          attractionName: 'Breakfast & Checkout',
          description: 'Enjoy local breakfast, pack bags, and check out.',
          estimatedExpense: 600,
          category: 'Food',
        },
        {
          time: '11:30 AM',
          attractionName: 'Return Journey',
          description: 'Head back home with unforgettable memories.',
          estimatedExpense: 0,
          category: 'Transport',
        },
      ];
    } else {
      activities = [
        {
          time: '09:30 AM',
          attractionName: `Top Attractions in ${destinationName}`,
          description: 'Explore iconic landmarks, scenic spots, and heritage sites.',
          estimatedExpense: 1200,
          category: 'Sightseeing',
        },
        {
          time: '01:30 PM',
          attractionName: 'Local Food Experience',
          description: 'Savor authentic regional cuisine at a popular eatery.',
          estimatedExpense: 800,
          category: 'Food',
        },
      ];
    }

    days.push({
      dayNumber: i + 1,
      title,
      date: isoDate,
      activities,
    });
  }

  return days;
};

// GET /api/trips
const getMyTrips = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const filter = { user: req.user._id };

    if (status && status !== 'All') filter.status = status;
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [{ tripName: regex }, { destination: regex }, { startingLocation: regex }];
    }

    const trips = await Trip.find(filter).sort({ startDate: 1, createdAt: -1 });
    const allTrips = await Trip.find({ user: req.user._id });

    const stats = {
      totalTrips: allTrips.length,
      upcomingTrips: allTrips.filter((t) => ['Upcoming', 'Planning', 'Ongoing'].includes(t.status)).length,
      completedTrips: allTrips.filter((t) => t.status === 'Completed').length,
      totalBudget: allTrips.reduce((sum, t) => sum + (t.totalBudget || 0), 0),
      totalPlannedExpenses: allTrips.reduce((sum, t) => {
        const itinerarySum = (t.itinerary || []).reduce(
          (dSum, day) =>
            dSum + (day.activities || []).reduce((aSum, a) => aSum + (a.estimatedExpense || 0), 0),
          0
        );
        const extraSum = (t.expenses || []).reduce((eSum, e) => eSum + (e.amount || 0), 0);
        return sum + Math.max(itinerarySum, extraSum);
      }, 0),
    };

    res.json({ success: true, count: trips.length, trips, stats });
  } catch (error) {
    next(error);
  }
};

// GET /api/trips/:id
const getTripById = async (req, res, next) => {
  try {
    const trip = await Trip.findById(req.params.id).populate('destinationRef');
    if (!trip) {
      return res.status(404).json({ success: false, message: 'Trip not found.' });
    }
    if (trip.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to view this trip.' });
    }
    res.json({ success: true, trip });
  } catch (error) {
    next(error);
  }
};

// POST /api/trips
const createTrip = async (req, res, next) => {
  try {
    const {
      tripName,
      destination,
      destinationRef,
      startingLocation,
      startDate,
      endDate,
      travellersCount,
      travelType,
      transportationType,
      accommodationPreference,
      totalBudget,
      description,
      status,
      coverImage,
    } = req.body;

    if (!tripName || !destination || !startingLocation || !startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: 'Trip name, destination, starting location, and dates are required.',
      });
    }

    if (new Date(endDate) < new Date(startDate)) {
      return res.status(400).json({
        success: false,
        message: 'End date cannot be earlier than start date.',
      });
    }

    let resolvedCover = coverImage;
    let resolvedDestId = destinationRef || null;

    if (!resolvedDestId) {
      const matched = await Destination.findOne({
        name: new RegExp(destination.split(',')[0].trim(), 'i'),
      });
      if (matched) {
        resolvedDestId = matched._id;
        if (!resolvedCover) resolvedCover = matched.imageUrl;
      }
    } else if (!resolvedCover) {
      const destDoc = await Destination.findById(resolvedDestId);
      if (destDoc) resolvedCover = destDoc.imageUrl;
    }

    const itinerary = buildStarterItinerary(startDate, endDate, destination);

    const trip = await Trip.create({
      user: req.user._id,
      tripName: tripName.trim(),
      destination: destination.trim(),
      destinationRef: resolvedDestId,
      startingLocation: startingLocation.trim(),
      startDate,
      endDate,
      travellersCount: Number(travellersCount) || 1,
      travelType: travelType || 'Family Trip',
      transportationType: transportationType || 'Flight',
      accommodationPreference: accommodationPreference || 'Hotel',
      totalBudget: Number(totalBudget) || 0,
      description: description || '',
      status: status || 'Upcoming',
      coverImage:
        resolvedCover ||
        'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80',
      itinerary,
    });

    res.status(201).json({
      success: true,
      message: 'Trip created and starter itinerary generated!',
      trip,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/trips/:id
const updateTrip = async (req, res, next) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip) {
      return res.status(404).json({ success: false, message: 'Trip not found.' });
    }
    if (trip.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to update this trip.' });
    }

    const allowedFields = [
      'tripName',
      'destination',
      'startingLocation',
      'startDate',
      'endDate',
      'travellersCount',
      'travelType',
      'transportationType',
      'accommodationPreference',
      'totalBudget',
      'description',
      'status',
      'coverImage',
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        trip[field] = req.body[field];
      }
    });

    await trip.save();
    res.json({ success: true, message: 'Trip updated successfully.', trip });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/trips/:id
const deleteTrip = async (req, res, next) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip) {
      return res.status(404).json({ success: false, message: 'Trip not found.' });
    }
    if (trip.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this trip.' });
    }

    await trip.deleteOne();
    res.json({ success: true, message: 'Trip deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

// POST /api/trips/:id/duplicate
const duplicateTrip = async (req, res, next) => {
  try {
    const source = await Trip.findById(req.params.id);
    if (!source) {
      return res.status(404).json({ success: false, message: 'Trip not found.' });
    }
    if (source.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to duplicate this trip.' });
    }

    const clonedItinerary = (source.itinerary || []).map((day) => ({
      dayNumber: day.dayNumber,
      title: day.title,
      date: day.date,
      activities: (day.activities || []).map((act) => ({
        time: act.time,
        attractionName: act.attractionName,
        description: act.description,
        estimatedExpense: act.estimatedExpense,
        category: act.category,
        notes: act.notes,
        completed: false,
      })),
    }));

    const duplicated = await Trip.create({
      user: req.user._id,
      tripName: `${source.tripName} (Copy)`,
      destination: source.destination,
      destinationRef: source.destinationRef,
      startingLocation: source.startingLocation,
      startDate: source.startDate,
      endDate: source.endDate,
      travellersCount: source.travellersCount,
      travelType: source.travelType,
      transportationType: source.transportationType,
      accommodationPreference: source.accommodationPreference,
      totalBudget: source.totalBudget,
      description: source.description,
      status: 'Planning',
      coverImage: source.coverImage,
      itinerary: clonedItinerary,
      expenses: [],
    });

    res.status(201).json({
      success: true,
      message: 'Trip duplicated successfully!',
      trip: duplicated,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/trips/:id/expenses
const addTripExpense = async (req, res, next) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip || trip.user.toString() !== req.user._id.toString()) {
      return res.status(404).json({ success: false, message: 'Trip not found.' });
    }

    const { title, category, amount, date, notes } = req.body;
    if (!title || amount === undefined) {
      return res.status(400).json({ success: false, message: 'Expense title and amount are required.' });
    }

    trip.expenses.push({
      title: title.trim(),
      category: category || 'Other',
      amount: Number(amount) || 0,
      date: date || new Date().toISOString().split('T')[0],
      notes: notes || '',
    });

    await trip.save();
    res.status(201).json({ success: true, message: 'Expense recorded.', trip });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/trips/:id/expenses/:expenseId
const deleteTripExpense = async (req, res, next) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip || trip.user.toString() !== req.user._id.toString()) {
      return res.status(404).json({ success: false, message: 'Trip not found.' });
    }

    trip.expenses = trip.expenses.filter((e) => e._id.toString() !== req.params.expenseId);
    await trip.save();
    res.json({ success: true, message: 'Expense removed.', trip });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMyTrips,
  getTripById,
  createTrip,
  updateTrip,
  deleteTrip,
  duplicateTrip,
  addTripExpense,
  deleteTripExpense,
};
