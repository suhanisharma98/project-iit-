import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchRestaurantById, postReview } from '../services/api';
import ReviewForm from '../components/ReviewForm';
import Loader from '../components/Loader';

function RestaurantDetail() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRestaurantById(id)
      .then(res => {
        setRestaurant(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const handleAddReview = async (review) => {
    await postReview(id, review);
    setRestaurant(prev => ({
      ...prev,
      reviews: [...prev.reviews, review],
    }));
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h2>{restaurant.name}</h2>
      <p>{restaurant.address}</p>
      <p>{restaurant.cuisine}</p>

      <h4 className="mt-4">Reviews</h4>
      <ul className="list-group mb-4">
        {restaurant.reviews.map((r, idx) => (
          <li key={idx} className="list-group-item">
            <strong>{r.name}</strong> ({r.rating}/5): {r.comment}
          </li>
        ))}
      </ul>

      <ReviewForm onSubmit={handleAddReview} />
    </div>
  );
}

export default RestaurantDetail;
