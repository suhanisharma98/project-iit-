import React from 'react';
import { Link } from 'react-router-dom';

function RestaurantCard({ restaurant }) {
  return (
    <div className="card h-100">
      <div className="card-body">
        <h5>{restaurant.name}</h5>
        <p className="text-muted">{restaurant.cuisine}</p>
        <p>{restaurant.reviews?.[0]?.comment?.slice(0, 50)}...</p>
        <Link to={`/restaurants/${restaurant._id}`} className="btn btn-primary btn-sm">
          View Details
        </Link>
      </div>
    </div>
  );
}

export default RestaurantCard;
