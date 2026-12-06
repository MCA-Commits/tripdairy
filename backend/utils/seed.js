const dotenv = require('dotenv');
const connectDB = require('../config/db');
const User = require('../models/User');
const Destination = require('../models/Destination');
const Trip = require('../models/Trip');
const DiaryEntry = require('../models/DiaryEntry');
const { destinationsData } = require('./seedData');

dotenv.config();

const ensureSeedData = async (forceReset = false) => {
  const existingDestinations = await Destination.countDocuments();
  if (existingDestinations > 0 && !forceReset) {
    return { seeded: false };
  }

  if (forceReset) {
    await Promise.all([
      Destination.deleteMany({}),
      User.deleteMany({}),
      Trip.deleteMany({}),
      DiaryEntry.deleteMany({}),
    ]);
  }

  const createdDestinations = await Destination.insertMany(destinationsData);
  const ooty = createdDestinations.find((d) => d.name.includes('Ooty'));
  const munnar = createdDestinations.find((d) => d.name.includes('Munnar'));
  const bali = createdDestinations.find((d) => d.name.includes('Bali'));
  const jaipur = createdDestinations.find((d) => d.name.includes('Jaipur'));

  // Create demo traveler and admin user
  let demoUser = await User.findOne({ email: 'arjun@tripdiary.com' });
  if (!demoUser) {
    demoUser = await User.create({
      name: 'Arjun Sharma',
      email: 'arjun@tripdiary.com',
      phone: '+91 98765 43210',
      password: 'Password@123',
      homeCity: 'Chennai, India',
      bio: 'Mountain lover, coffee enthusiast, and weekend road-tripper.',
      role: 'user',
      wishlist: [munnar?._id, bali?._id, jaipur?._id].filter(Boolean),
    });
  }

  const existingAdmin = await User.findOne({ email: 'admin@tripdiary.com' });
  if (!existingAdmin) {
    await User.create({
      name: 'TripDiary Admin',
      email: 'admin@tripdiary.com',
      phone: '+91 90000 11111',
      password: 'Admin@123',
      homeCity: 'Bengaluru, India',
      bio: 'Platform administrator and destination curator.',
      role: 'admin',
      wishlist: [],
    });
  }

  const existingTrips = await Trip.countDocuments({ user: demoUser._id });
  if (existingTrips === 0) {
    const ootyTrip = await Trip.create({
      user: demoUser._id,
      tripName: 'Nilgiri Misty Escape to Ooty',
      destination: 'Ooty – Queen of Hill Stations, Tamil Nadu',
      destinationRef: ooty?._id || null,
      startingLocation: 'Chennai',
      startDate: '2026-12-20',
      endDate: '2026-12-22',
      travellersCount: 4,
      travelType: 'Family Trip',
      transportationType: 'Car / Road Trip',
      accommodationPreference: 'Resort',
      totalBudget: 28000,
      description: 'Three relaxing days exploring Ooty tea gardens, toy train, and mountain peaks.',
      status: 'Upcoming',
      coverImage: ooty?.imageUrl,
      itinerary: [
        {
          dayNumber: 1,
          title: 'Day 1 – Arrival',
          date: '2026-12-20',
          activities: [
            {
              time: '11:30 AM',
              attractionName: 'Resort Check-in & Welcome Tea',
              description: 'Freshen up at our hillside cottage overlooking tea valleys.',
              estimatedExpense: 6500,
              category: 'Stay',
              notes: 'Confirm early check-in request',
            },
            {
              time: '03:00 PM',
              attractionName: 'Ooty Botanical Gardens',
              description: 'Stroll through terraced flower beds and ancient fossilized tree.',
              estimatedExpense: 800,
              category: 'Sightseeing',
              notes: 'Carry camera & light jacket',
            },
            {
              time: '05:30 PM',
              attractionName: 'Ooty Lake Evening Boating',
              description: 'Pedal boating followed by hot masala corn by the promenade.',
              estimatedExpense: 1200,
              category: 'Food',
              notes: 'Try local homemade chocolates nearby',
            },
          ],
        },
        {
          dayNumber: 2,
          title: 'Day 2 – Exploration',
          date: '2026-12-21',
          activities: [
            {
              time: '08:30 AM',
              attractionName: 'Doddabetta Peak & Tea Factory',
              description: 'Morning panoramic views and fresh Nilgiri tea tasting.',
              estimatedExpense: 1500,
              category: 'Sightseeing',
              notes: 'Best views before 10 AM',
            },
            {
              time: '01:30 PM',
              attractionName: 'Charing Cross Local Food & Shopping',
              description: 'South Indian thali lunch and eucalyptus oil / spice shopping.',
              estimatedExpense: 2400,
              category: 'Shopping',
              notes: '',
            },
            {
              time: '04:00 PM',
              attractionName: 'Nilgiri Mountain Toy Train to Coonoor',
              description: 'Heritage steam/diesel train ride through misty tunnels.',
              estimatedExpense: 1800,
              category: 'Transport',
              notes: 'Tickets booked in First Class',
            },
          ],
        },
        {
          dayNumber: 3,
          title: 'Day 3 – Return',
          date: '2026-12-22',
          activities: [
            {
              time: '08:00 AM',
              attractionName: 'Breakfast & Resort Checkout',
              description: 'Hearty breakfast and pack souvenirs before checkout.',
              estimatedExpense: 900,
              category: 'Food',
              notes: '',
            },
            {
              time: '10:30 AM',
              attractionName: 'Pykara Waterfalls Stop & Return Drive',
              description: 'Quick photo stop at Pykara pine forest en route back to Chennai.',
              estimatedExpense: 2200,
              category: 'Transport',
              notes: 'Fuel & highway tolls',
            },
          ],
        },
      ],
      expenses: [
        { title: 'Resort Advance Booking', category: 'Accommodation', amount: 6500, date: '2026-12-01' },
        { title: 'Toy Train Tickets (4x)', category: 'Transport', amount: 1800, date: '2026-12-02' },
      ],
    });

    const munnarTrip = await Trip.create({
      user: demoUser._id,
      tripName: 'Munnar Tea Trail & Mist',
      destination: 'Munnar, Kerala',
      destinationRef: munnar?._id || null,
      startingLocation: 'Kochi',
      startDate: '2026-10-12',
      endDate: '2026-10-14',
      travellersCount: 2,
      travelType: 'Couple Trip',
      transportationType: 'Car / Road Trip',
      accommodationPreference: 'Homestay',
      totalBudget: 19500,
      description: 'Completed autumn retreat across Eravikulam and Top Station.',
      status: 'Completed',
      coverImage: munnar?.imageUrl,
      itinerary: [
        {
          dayNumber: 1,
          title: 'Day 1 – Arrival',
          date: '2026-10-12',
          activities: [
            {
              time: '12:00 PM',
              attractionName: 'Cheeyappara Waterfalls & Homestay Check-in',
              description: 'Scenic drive from Kochi with waterfall stops.',
              estimatedExpense: 4200,
              category: 'Stay',
            },
          ],
        },
      ],
      expenses: [
        { title: 'Hillside Homestay (2 Nights)', category: 'Accommodation', amount: 7200, date: '2026-10-12' },
        { title: 'Fuel & Jeep Safari', category: 'Transport', amount: 4800, date: '2026-10-13' },
        { title: 'Kerala Meals & Spices', category: 'Food & Dining', amount: 3400, date: '2026-10-14' },
      ],
    });

    await Trip.create({
      user: demoUser._id,
      tripName: 'Bali Tropical Dream Week',
      destination: 'Bali, Indonesia',
      destinationRef: bali?._id || null,
      startingLocation: 'Bengaluru',
      startDate: '2027-02-10',
      endDate: '2027-02-15',
      travellersCount: 2,
      travelType: 'Friends Trip',
      transportationType: 'Flight',
      accommodationPreference: 'Villa',
      totalBudget: 85000,
      description: 'Ubud jungle villas, Nusa Penida day trip, and Uluwatu cliff sunsets.',
      status: 'Planning',
      coverImage: bali?.imageUrl,
      itinerary: [
        {
          dayNumber: 1,
          title: 'Day 1 – Arrival in Ubud',
          date: '2027-02-10',
          activities: [
            {
              time: '02:00 PM',
              attractionName: 'Ngurah Rai Arrival & Ubud Villa Check-in',
              description: 'Airport pickup and relax by private infinity pool.',
              estimatedExpense: 9500,
              category: 'Stay',
            },
          ],
        },
      ],
      expenses: [
        { title: 'Round-trip Flight Watchlist Estimate', category: 'Transport', amount: 32000, date: '2026-12-05' },
      ],
    });

    await DiaryEntry.insertMany([
      {
        user: demoUser._id,
        trip: munnarTrip._id,
        title: 'Sunrise Above the Clouds at Kolukkumalai',
        location: 'Munnar, Kerala',
        date: '2026-10-13',
        mood: 'Inspired',
        story:
          'Woke up at 4:30 AM for an off-road jeep climb up to Kolukkumalai. Watching the orange sun pierce through a blanket of silver clouds over endless tea ridges with a hot cup of cardamom tea in hand is a memory I will cherish forever.',
        highlights: ['4x4 Jeep Sunrise', 'Cardamom Tea Tasting', 'Spotted Nilgiri Tahr'],
        photoUrl: munnar?.imageUrl,
        isFavorite: true,
      },
      {
        user: demoUser._id,
        trip: ootyTrip._id,
        title: 'Planning Our Nilgiri Toy Train Route',
        location: 'Ooty, Tamil Nadu',
        date: '2026-12-04',
        mood: 'Amazing',
        story:
          'Secured window seats on the heritage mountain railway between Ooty and Coonoor! Packed everyone’s favorite travel playlist and mapped out all the tea bakeries along Charing Cross.',
        highlights: ['First Class Toy Train', 'Charing Cross Bakeries'],
        photoUrl: ooty?.imageUrl,
        isFavorite: false,
      },
    ]);
  }

  return { seeded: true, count: createdDestinations.length };
};

if (require.main === module) {
  connectDB()
    .then(async () => {
      const res = await ensureSeedData(true);
      console.log('Database seeded successfully:', res);
      process.exit(0);
    })
    .catch((err) => {
      console.error('Seed error:', err);
      process.exit(1);
    });
}

module.exports = { ensureSeedData };
