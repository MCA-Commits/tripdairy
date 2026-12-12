const Trip = require('../../models/Trip');
const Destination = require('../../models/Destination');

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
      title = 'Day 1 – Arrival';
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

const listUserTrips = async (userId, { status, search }) => {
  const filter = { user: userId };

  if (status && status !== 'All') filter.status = status;
  if (search && search.trim()) {
    const regex = new RegExp(search.trim(), 'i');
    filter.$or = [{ tripName: regex }, { destination: regex }, { startingLocation: regex }];
  }

  const [trips, allTrips] = await Promise.all([
    Trip.find(filter).sort({ startDate: 1, createdAt: -1 }),
    Trip.find({ user: userId }),
  ]);

  const stats = {
    totalTrips: allTrips.length,
    upcomingTrips: allTrips.filter((t) => ['Upcoming', 'Planning', 'Ongoing'].includes(t.status))
      .length,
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

  return { trips, stats };
};

const findTripForUser = async (tripId, user, action = 'view') => {
  const trip = await Trip.findById(tripId).populate('destinationRef');
  if (!trip) {
    const err = new Error('Trip not found.');
    err.statusCode = 404;
    throw err;
  }
  if (trip.user.toString() !== user._id.toString() && user.role !== 'admin') {
    const err = new Error(`Not authorized to ${action} this trip.`);
    err.statusCode = 403;
    throw err;
  }
  return trip;
};

const createUserTrip = async (userId, payload) => {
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
  } = payload;

  if (!tripName || !destination || !startingLocation || !startDate || !endDate) {
    const err = new Error('Trip name, destination, starting location, and dates are required.');
    err.statusCode = 400;
    throw err;
  }

  if (new Date(endDate) < new Date(startDate)) {
    const err = new Error('End date cannot be earlier than start date.');
    err.statusCode = 400;
    throw err;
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

  return Trip.create({
    user: userId,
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
};

const updateUserTrip = async (tripId, user, payload) => {
  const trip = await findTripForUser(tripId, user, 'update');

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
    if (payload[field] !== undefined) {
      trip[field] = payload[field];
    }
  });

  await trip.save();
  return trip;
};

const deleteUserTrip = async (tripId, user) => {
  const trip = await findTripForUser(tripId, user, 'delete');
  await trip.deleteOne();
};

const cloneUserTrip = async (tripId, userId) => {
  const source = await Trip.findById(tripId);
  if (!source) {
    const err = new Error('Trip not found.');
    err.statusCode = 404;
    throw err;
  }
  if (source.user.toString() !== userId.toString()) {
    const err = new Error('Not authorized to duplicate this trip.');
    err.statusCode = 403;
    throw err;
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

  return Trip.create({
    user: userId,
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
};

module.exports = {
  buildStarterItinerary,
  listUserTrips,
  findTripForUser,
  createUserTrip,
  updateUserTrip,
  deleteUserTrip,
  cloneUserTrip,
};
