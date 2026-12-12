const Destination = require('../../models/Destination');

const queryDestinations = async (query) => {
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
  } = query;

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

  return {
    destinations,
    filters: {
      countries: countries.sort(),
      states: states.sort(),
    },
  };
};

const findDestinationByIdOrSlug = async (id) => {
  const isObjectId = /^[0-9a-fA-F]{24}$/.test(id);
  return isObjectId ? Destination.findById(id) : Destination.findOne({ slug: id });
};

module.exports = { queryDestinations, findDestinationByIdOrSlug };
