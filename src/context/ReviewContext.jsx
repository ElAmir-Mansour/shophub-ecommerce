import React, { createContext, useState, useContext, useEffect } from 'react';

const ReviewContext = createContext();

export const useReviews = () => {
  const context = useContext(ReviewContext);
  if (!context) {
    throw new Error('useReviews must be used within a ReviewProvider');
  }
  return context;
};

export const ReviewProvider = ({ children }) => {
  const [reviews, setReviews] = useState(() => {
    const savedReviews = localStorage.getItem('reviews');
    return savedReviews ? JSON.parse(savedReviews) : {};
  });

  useEffect(() => {
    localStorage.setItem('reviews', JSON.stringify(reviews));
  }, [reviews]);

  const addReview = (productId, review) => {
    const newReview = {
      id: Date.now(),
      ...review,
      date: new Date().toISOString(),
      helpful: 0,
      verified: true
    };

    setReviews(prev => ({
      ...prev,
      [productId]: [...(prev[productId] || []), newReview]
    }));

    return newReview;
  };

  const getReviews = (productId) => {
    return reviews[productId] || [];
  };

  const markHelpful = (productId, reviewId) => {
    setReviews(prev => ({
      ...prev,
      [productId]: prev[productId]?.map(review =>
        review.id === reviewId
          ? { ...review, helpful: review.helpful + 1 }
          : review
      )
    }));
  };

  const getAverageRating = (productId) => {
    const productReviews = reviews[productId] || [];
    if (productReviews.length === 0) return 0;
    const sum = productReviews.reduce((acc, review) => acc + review.rating, 0);
    return (sum / productReviews.length).toFixed(1);
  };

  const getRatingDistribution = (productId) => {
    const productReviews = reviews[productId] || [];
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    productReviews.forEach(review => {
      distribution[review.rating]++;
    });
    return distribution;
  };

  const value = {
    reviews,
    addReview,
    getReviews,
    markHelpful,
    getAverageRating,
    getRatingDistribution
  };

  return <ReviewContext.Provider value={value}>{children}</ReviewContext.Provider>;
};
