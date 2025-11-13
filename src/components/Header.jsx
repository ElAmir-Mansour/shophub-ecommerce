import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import AuthModal from './AuthModal';
import './Header.css';

const Header = () => {
  const { getCartCount } = useCart();
  const { wishlistItems } = useWishlist();
  const { user, logout } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [showUserMenu, setShowUserMenu] = useState(false);

  const openAuthModal = (mode) => {
    setAuthMode(mode);
    setAuthModalOpen(true);
    setMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
  };

  return (
    <>
      <header className="header">
        <div className="header-container">
          <Link to="/" className="logo">
            <h1>🛍️ ElAmir Shopping</h1>
          </Link>

          <button 
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>

          <nav className={`nav ${menuOpen ? 'open' : ''}`}>
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/products" onClick={() => setMenuOpen(false)}>Products</Link>
            
            <Link to="/wishlist" className="icon-link" onClick={() => setMenuOpen(false)}>
              ❤️
              {wishlistItems.length > 0 && (
                <span className="badge">{wishlistItems.length}</span>
              )}
            </Link>

            <Link to="/cart" className="icon-link" onClick={() => setMenuOpen(false)}>
              🛒
              {getCartCount() > 0 && (
                <span className="badge">{getCartCount()}</span>
              )}
            </Link>

            <button className="theme-toggle" onClick={toggleTheme} title="Toggle theme">
              {isDarkMode ? '☀️' : '🌙'}
            </button>

            {user ? (
              <div className="user-menu">
                <button 
                  className="user-avatar-btn"
                  onClick={() => setShowUserMenu(!showUserMenu)}
                >
                  <img src={user.avatar} alt={user.name} />
                </button>
                {showUserMenu && (
                  <div className="user-dropdown">
                    <Link to="/account" onClick={() => { setShowUserMenu(false); setMenuOpen(false); }}>
                      👤 My Account
                    </Link>
                    <Link to="/account" onClick={() => { setShowUserMenu(false); setMenuOpen(false); }}>
                      📦 My Orders
                    </Link>
                    <button onClick={handleLogout}>🚪 Logout</button>
                  </div>
                )}
              </div>
            ) : (
              <div className="auth-buttons">
                <button 
                  className="login-btn"
                  onClick={() => openAuthModal('login')}
                >
                  Login
                </button>
                <button 
                  className="signup-btn"
                  onClick={() => openAuthModal('signup')}
                >
                  Sign Up
                </button>
              </div>
            )}
          </nav>
        </div>
      </header>

      <AuthModal 
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authMode}
      />
    </>
  );
};

export default Header;
