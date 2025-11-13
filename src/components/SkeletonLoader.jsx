import React from 'react';
import './SkeletonLoader.css';

export const ProductCardSkeleton = () => {
  return (
    <div className="skeleton-card">
      <div className="skeleton-image"></div>
      <div className="skeleton-content">
        <div className="skeleton-text skeleton-text-small"></div>
        <div className="skeleton-text skeleton-text-medium"></div>
        <div className="skeleton-text skeleton-text-large"></div>
        <div className="skeleton-text skeleton-text-small"></div>
        <div className="skeleton-footer">
          <div className="skeleton-text skeleton-text-price"></div>
          <div className="skeleton-button"></div>
        </div>
      </div>
    </div>
  );
};

export const ProductGridSkeleton = ({ count = 8 }) => {
  return (
    <div className="products-grid">
      {Array.from({ length: count }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
};

export default ProductCardSkeleton;
