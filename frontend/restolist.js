import React, { useEffect, useState } from 'react';
import { fetchRestaurants } from '../services/api';
import RestaurantCard from '../components/RestaurantCard';
import Loader from '../components/Loader';

function RestaurantList() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRestaurants()
      .then(res => {
        setRestaurants(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load restaurants');
        setLoading(false);
      });
  }, []);

  if (loading) return <Loader />;
  if (error) return <p>{error}</p>;

  return (
    <div className="row">
      {restaurants.map((restaurant) => (
        <div className="col-md-4 mb-3" key={restaurant._id}>
          <RestaurantCard restaurant={restaurant} />
        </div>
      ))}
    </div>
  );
}

export default RestaurantList;
