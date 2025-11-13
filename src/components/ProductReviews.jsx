import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useReviews } from '../context/ReviewContext';
import { useAuth } from '../context/AuthContext';
import { showToast } from '../utils/toast';
import './ProductReviews.css';

const ProductReviews = ({ productId }) => {
  const { getReviews, addReview, markHelpful, getAverageRating, getRatingDistribution } = useReviews();
  const { user } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [newReview, setNewReview] = useState({
    rating: 5,
    title: '',
    comment: '',
    name: user?.name || ''
  });

  const reviews = getReviews(productId);
  const averageRating = getAverageRating(productId);
  const distribution = getRatingDistribution(productId);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user) {
      showToast.error('Please login to write a review');
      return;
    }

    if (!newReview.title.trim() || !newReview.comment.trim()) {
      showToast.error('Please fill in all fields');
      return;
    }

    addReview(productId, {
      ...newReview,
      userName: user.name,
      userAvatar: user.avatar
    });

    showToast.success('Review submitted successfully!');
    setNewReview({ rating: 5, title: '', comment: '', name: user.name });
    setShowForm(false);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getRatingPercentage = (rating) => {
    const total = reviews.length;
    return total > 0 ? (distribution[rating] / total) * 100 : 0;
  };

  return (
    <div className="product-reviews">
      <div className="reviews-header">
        <h2>Customer Reviews</h2>
        <button 
          className="write-review-btn"
          onClick={() => setShowForm(!showForm)}
        >
          ✍️ Write a Review
        </button>
      </div>

      {reviews.length > 0 && (
        <div className="reviews-summary">
          <div className="average-rating">
            <div className="rating-number">{averageRating}</div>
            <div className="rating-stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className={i < Math.floor(averageRating) ? 'star filled' : 'star'}>
                  ⭐
                </span>
              ))}
            </div>
            <div className="rating-count">{reviews.length} reviews</div>
          </div>

          <div className="rating-distribution">
            {[5, 4, 3, 2, 1].map(rating => (
              <div key={rating} className="distribution-row">
                <span className="rating-label">{rating} ⭐</span>
                <div className="distribution-bar">
                  <div 
                    className="distribution-fill"
                    style={{ width: `${getRatingPercentage(rating)}%` }}
                  ></div>
                </div>
                <span className="rating-count-small">{distribution[rating]}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {showForm && (
        <motion.div
          className="review-form"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          <h3>Write Your Review</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Rating</label>
              <div className="star-rating">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    type="button"
                    className={star <= newReview.rating ? 'star active' : 'star'}
                    onClick={() => setNewReview({ ...newReview, rating: star })}
                  >
                    ⭐
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Review Title</label>
              <input
                type="text"
                value={newReview.title}
                onChange={(e) => setNewReview({ ...newReview, title: e.target.value })}
                placeholder="Sum up your experience"
                required
              />
            </div>

            <div className="form-group">
              <label>Your Review</label>
              <textarea
                value={newReview.comment}
                onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                placeholder="Share your thoughts about this product"
                rows="5"
                required
              ></textarea>
            </div>

            <div className="form-actions">
              <button type="button" onClick={() => setShowForm(false)} className="cancel-btn">
                Cancel
              </button>
              <button type="submit" className="submit-review-btn">
                Submit Review
              </button>
            </div>
          </form>
        </motion.div>
      )}

      <div className="reviews-list">
        {reviews.length === 0 ? (
          <div className="no-reviews">
            <p>No reviews yet. Be the first to review this product!</p>
          </div>
        ) : (
          reviews.map(review => (
            <motion.div
              key={review.id}
              className="review-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="review-header">
                <div className="reviewer-info">
                  <img 
                    src={review.userAvatar || 'https://ui-avatars.com/api/?name=User&background=3498db&color=fff'} 
                    alt={review.userName}
                    className="reviewer-avatar"
                  />
                  <div>
                    <div className="reviewer-name">
                      {review.userName}
                      {review.verified && <span className="verified-badge">✓ Verified</span>}
                    </div>
                    <div className="review-date">{formatDate(review.date)}</div>
                  </div>
                </div>
                <div className="review-rating">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className={i < review.rating ? 'star filled' : 'star'}>
                      ⭐
                    </span>
                  ))}
                </div>
              </div>

              <h4 className="review-title">{review.title}</h4>
              <p className="review-comment">{review.comment}</p>

              <div className="review-footer">
                <button 
                  className="helpful-btn"
                  onClick={() => {
                    markHelpful(productId, review.id);
                    showToast.success('Thanks for your feedback!');
                  }}
                >
                  👍 Helpful ({review.helpful})
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProductReviews;
