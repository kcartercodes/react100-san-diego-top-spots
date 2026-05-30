import { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';
import TopSpots from './TopSpots';

const App = () => {
  const [topspots, setTopspots] = useState([]);

  useEffect(() => {
    axios
      .get('https://ccc.helloworldbox.com/items/top_spots')
      .then((response) => {
        setTopspots(response.data.data);
      });
  }, []);

 return (
  <main
    className="app-background py-5"
    style={{ backgroundImage: "url('/san-diego-bg.jpg')" }}
  >
    <div className="container">
      <header className="text-center mb-5 text-white">
        <h1 className="display-4 fw-bold">San Diego Top Spots</h1>
        <p className="lead">
          A list of the top 30 places to see in San Diego, California.
        </p>
      </header>

      <TopSpots spots={topspots} />
    </div>
  </main>
);
};

export default App;