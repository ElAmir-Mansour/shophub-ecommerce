import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { showToast } from '../utils/toast';
import './Wishlist.css';

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleAddToCart = (product) => {
    addToCart(product);
    showToast.success(`${product.name} added to cart!`);
  };

  const handleRemove = (productId, productName) => {
    removeFromWishlist(productId);
    showToast.success(`${productName} removed from wishlist`);
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="wishlist-page">
        <h1>My Wishlist</h1>
        <div className="empty-wishlist">
          <div className="empty-icon">💝</div>
          <h2>Your wishlist is empty</h2>
          <p>Save items you love for later!</p>
          <Link to="/products" className="continue-shopping">
            Discover Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="wishlist-header">
        <h1>My Wishlist</h1>
        <span className="wishlist-count">{wishlistItems.length} items</span>
      </div>

      <div className="wishlist-grid">
        {wishlistItems.map((product, index) => (
          <motion.div
            key={product.id}
            className="wishlist-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <button
              className="remove-btn"
              onClick={() => handleRemove(product.id, product.name)}
              title="Remove from wishlist"
            >
              ❌
            </button>

            <Link to={`/product/${product.id}`} className="product-link">
              <div className="wishlist-image">
                <img src={product.image} alt={product.name} />
                {product.stock === 0 && (
                  <div className="out-of-stock-overlay">Out of Stock</div>
                )}
              </div>

              <div className="wishlist-info">
                <span className="product-category">{product.category}</span>
                <h3>{product.name}</h3>
                <p className="product-description">{product.description}</p>
                
                <div className="product-rating">
                  {'⭐'.repeat(Math.floor(product.rating))}
                  <span>({product.rating})</span>
                </div>

                <div className="price-stock">
                  <span className="price">${product.price.toFixed(2)}</span>
                  {product.stock > 0 && product.stock < 10 && (
                    <span className="low-stock">Only {product.stock} left!</span>
                  )}
                </div>
              </div>
            </Link>

            <button
              className="add-to-cart-btn"
              onClick={() => handleAddToCart(product)}
              disabled={product.stock === 0}
            >
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
