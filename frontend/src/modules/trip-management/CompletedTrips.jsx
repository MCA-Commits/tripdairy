import MyTrips from './MyTrips';

const CompletedTrips = () => (
  <MyTrips
    allowedStatuses={['Completed']}
    pageTitle="Completed Trips"
    pageSubtitle="Look back at your finished journeys and clone them for future adventures."
    hideTabs
  />
);

export default CompletedTrips;
