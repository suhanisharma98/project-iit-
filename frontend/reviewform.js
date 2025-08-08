import React, { useState } from 'react';

function ReviewForm({ onSubmit }) {
  const [form, setForm] = useState({ name: '', rating: '', comment: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.rating || !form.comment) return alert('Please fill all fields');
    onSubmit(form);
    setForm({ name: '', rating: '', comment: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="card p-3 shadow-sm">
      <h5 className="mb-3">Add a Review</h5>
      <input
        type="text"
        name="name"
        className="form-control mb-2"
        placeholder="Your Name"
        value={form.name}
        onChange={handleChange}
      />
      <input
        type="number"
        name="rating"
        className="form-control mb-2"
        placeholder="Rating (1-5)"
        value={form.rating}
        onChange={handleChange}
        min="1"
        max="5"
      />
      <textarea
        name="comment"
        className="form-control mb-2"
        placeholder="Your Comment"
        value={form.comment}
        onChange={handleChange}
      />
      <button type="submit" className="btn btn-success">Submit</button>
    </form>
  );
}

export default ReviewForm;
