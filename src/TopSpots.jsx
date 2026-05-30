import TopSpot from './TopSpot';

const TopSpots = ({ spots }) => {
  return (
    <section data-testid="topspots" className="row g-4">
      {spots.map((spot) => (
        <div className="col-12 col-md-6 col-lg-4" key={spot.id}>
          <TopSpot
            name={spot.name}
            description={spot.description}
            location={spot.location}
          />
        </div>
      ))}
    </section>
  );
};

export default TopSpots;