const Destination = require('../models/Destination');

// GET /api/destinations
const getDestinations = async (req, res, next) => {
  try {
    const {
      search,
      country,
      state,
      region,
      category,
      travelType,
      budgetTier,
      maxBudget,
      popular,
      trending,
    } = req.query;

    const filter = {};

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [
        { name: regex },
        { country: regex },
        { state: regex },
        { category: regex },
        { shortDescription: regex },
      ];
    }

    if (country && country !== 'All') filter.country = country;
    if (state && state !== 'All') filter.state = state;
    if (region && region !== 'All') filter.region = region;
    if (category && category !== 'All') filter.category = category;
    if (travelType && travelType !== 'All') filter.travelTypes = travelType;
    if (budgetTier && budgetTier !== 'All') filter.budgetTier = budgetTier;
    if (maxBudget && !Number.isNaN(Number(maxBudget))) {
      filter.estimatedBudget = { $lte: Number(maxBudget) };
    }
    if (popular === 'true') filter.isPopular = true;
    if (trending === 'true') filter.isTrending = true;

    const [destinations, countries, states] = await Promise.all([
      Destination.find(filter).sort({ isPopular: -1, rating: -1, name: 1 }),
      Destination.distinct('country'),
      Destination.distinct('state'),
    ]);

    res.json({
      success: true,
      count: destinations.length,
      destinations,
      filters: {
        countries: countries.sort(),
        states: states.sort(),
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/destinations/:id
const getDestinationById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(id);
    const destination = isObjectId
      ? await Destination.findById(id)
      : await Destination.findOne({ slug: id });

    if (!destination) {
      return res.status(404).json({ success: false, message: 'Destination not found.' });
    }

    res.json({ success: true, destination });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDestinations, getDestinationById };
