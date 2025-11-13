import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { showToast } from '../utils/toast';
import './Account.css';

const Account = () => {
  const { user, orders, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');

  if (!user) {
    navigate('/');
    return null;
  }

  const handleLogout = () => {
    logout();
    showToast.success('Logged out successfully');
    navigate('/');
  };

  const getStatusColor = (status) => {
    const colors = {
      processing: '#3498db',
      shipped: '#f39c12',
      delivered: '#27ae60',
      cancelled: '#e74c3c'
    };
    return colors[status] || '#7f8c8d';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="account-page">
      <div className="account-header">
        <div className="user-banner">
          <img src={user.avatar} alt={user.name} className="user-avatar-large" />
          <div className="user-info">
            <h1>{user.name}</h1>
            <p>{user.email}</p>
            <span className="member-since">Member since {formatDate(user.joinedDate)}</span>
          </div>
        </div>
      </div>

      <div className="account-content">
        <div className="account-sidebar">
          <nav className="account-nav">
            <button
              className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              👤 Profile
            </button>
            <button
              className={`nav-item ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              📦 Orders ({orders.length})
            </button>
            <button
              className={`nav-item ${activeTab === 'addresses' ? 'active' : ''}`}
              onClick={() => setActiveTab('addresses')}
            >
              📍 Addresses
            </button>
            <button
              className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
              onClick={() => setActiveTab('settings')}
            >
              ⚙️ Settings
            </button>
            <button className="nav-item logout-btn" onClick={handleLogout}>
              🚪 Logout
            </button>
          </nav>
        </div>

        <div className="account-main">
          {activeTab === 'profile' && (
            <motion.div
              className="tab-content"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2>Profile Information</h2>
              <div className="profile-section">
                <div className="info-row">
                  <label>Full Name</label>
                  <div className="info-value">{user.name}</div>
                </div>
                <div className="info-row">
                  <label>Email</label>
                  <div className="info-value">{user.email}</div>
                </div>
                <div className="info-row">
                  <label>Member Since</label>
                  <div className="info-value">{formatDate(user.joinedDate)}</div>
                </div>
                <div className="info-row">
                  <label>Total Orders</label>
                  <div className="info-value">{orders.length}</div>
                </div>
              </div>
              <button className="edit-profile-btn">Edit Profile</button>
            </motion.div>
          )}

          {activeTab === 'orders' && (
            <motion.div
              className="tab-content"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2>Order History</h2>
              {orders.length === 0 ? (
                <div className="empty-state">
                  <p>No orders yet</p>
                  <button onClick={() => navigate('/products')}>Start Shopping</button>
                </div>
              ) : (
                <div className="orders-list">
                  {orders.map(order => (
                    <div key={order.id} className="order-card">
                      <div className="order-header">
                        <div>
                          <h3>Order #{order.id}</h3>
                          <p className="order-date">{formatDate(order.date)}</p>
                        </div>
                        <span 
                          className="order-status"
                          style={{ backgroundColor: getStatusColor(order.status) }}
                        >
                          {order.status}
                        </span>
                      </div>
                      <div className="order-items">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="order-item">
                            <img src={item.image} alt={item.name} />
                            <div className="item-details">
                              <p className="item-name">{item.name}</p>
                              <p className="item-qty">Qty: {item.quantity}</p>
                            </div>
                            <span className="item-price">${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                      <div className="order-footer">
                        <span className="order-total">Total: ${order.total.toFixed(2)}</span>
                        <button className="view-order-btn">View Details</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'addresses' && (
            <motion.div
              className="tab-content"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2>Saved Addresses</h2>
              <div className="empty-state">
                <p>No saved addresses</p>
                <button>Add New Address</button>
              </div>
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div
              className="tab-content"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2>Account Settings</h2>
              <div className="settings-section">
                <div className="setting-item">
                  <div>
                    <h4>Email Notifications</h4>
                    <p>Receive order updates and promotions</p>
                  </div>
                  <label className="toggle">
                    <input type="checkbox" defaultChecked />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
                <div className="setting-item">
                  <div>
                    <h4>SMS Notifications</h4>
                    <p>Get text updates about your orders</p>
                  </div>
                  <label className="toggle">
                    <input type="checkbox" />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
                <div className="setting-item">
                  <div>
                    <h4>Marketing Emails</h4>
                    <p>Receive special offers and deals</p>
                  </div>
                  <label className="toggle">
                    <input type="checkbox" defaultChecked />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              </div>
              <div className="danger-zone">
                <h3>Danger Zone</h3>
                <button className="delete-account-btn">Delete Account</button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Account;
