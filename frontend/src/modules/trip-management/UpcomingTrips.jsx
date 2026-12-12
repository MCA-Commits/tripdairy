import MyTrips from './MyTrips';

const UpcomingTrips = () => (
  <MyTrips
    allowedStatuses={['Upcoming', 'Planning', 'Ongoing']}
    pageTitle="Upcoming & Active Trips"
    pageSubtitle="Trips currently in planning, upcoming, or ongoing."
    hideTabs
  />
);

export default UpcomingTrips;
