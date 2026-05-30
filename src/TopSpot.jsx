const SAN_DIEGO_CENTER = [32.7157, -117.1611];

const calculateDistance = (location) => {
  const [lat1, lon1] = SAN_DIEGO_CENTER;
  const [lat2, lon2] = location;

  const earthRadiusMiles = 3958.8;

  const latDifference = ((lat2 - lat1) * Math.PI) / 180;
  const lonDifference = ((lon2 - lon1) * Math.PI) / 180;

  const firstLatInRadians = (lat1 * Math.PI) / 180;
  const secondLatInRadians = (lat2 * Math.PI) / 180;

  const a =
    Math.sin(latDifference / 2) ** 2 +
    Math.cos(firstLatInRadians) *
      Math.cos(secondLatInRadians) *
      Math.sin(lonDifference / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return (earthRadiusMiles * c).toFixed(1);
};

const TopSpot = ({ name, description, location }) => {
  const googleMapsUrl = `https://maps.google.com/?q=${location[0]},${location[1]}`;
  const distance = calculateDistance(location);

  return (
    <article data-testid="topspot" className="card h-100 shadow-sm top-spot-card">
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between gap-3">
          <h4 className="card-title">{name}</h4>

          <span className="badge text-bg-secondary distance-badge">
            {distance} mi
          </span>
        </div>

        <p className="card-text flex-grow-1">{description}</p>

        <p className="location-info">
          Distance from downtown San Diego: {distance} miles
        </p>

        <a className="btn btn-primary" href={googleMapsUrl}>
          Open in Google Maps
        </a>
      </div>
    </article>
  );
};

export default TopSpot;