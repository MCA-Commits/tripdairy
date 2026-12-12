const destinationService = require('./destination.service');

// GET /api/destinations
const getDestinations = async (req, res, next) => {
  try {
    const { destinations, filters } = await destinationService.queryDestinations(req.query);
    res.json({
      success: true,
      count: destinations.length,
      destinations,
      filters,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/destinations/:id
const getDestinationById = async (req, res, next) => {
  try {
    const destination = await destinationService.findDestinationByIdOrSlug(req.params.id);
    if (!destination) {
      return res.status(404).json({ success: false, message: 'Destination not found.' });
    }
    res.json({ success: true, destination });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDestinations, getDestinationById };
