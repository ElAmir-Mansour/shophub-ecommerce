# ShopHub - Advanced E-Commerce Website

A fully functional, feature-rich e-commerce website built with React from scratch.

## ✨ Features

### Core Shopping Experience
- 🏠 **Home Page** - Animated hero section with featured products
- 📦 **Product Listing** - Browse all products with advanced search and filters
- 🔍 **Product Details** - Detailed product view with image gallery and specifications
- 🛒 **Shopping Cart** - Add, remove, and update quantities with real-time calculations
- 💳 **Checkout** - Complete checkout form with validation and order summary
- 📱 **Fully Responsive** - Optimized for desktop, tablet, and mobile devices

### User Experience Enhancements
- ❤️ **Wishlist** - Save favorite products for later
- ⭐ **Product Reviews** - Read and write customer reviews with ratings
- 🔔 **Toast Notifications** - Beautiful notifications for user actions
- 🌙 **Dark Mode** - Toggle between light and dark themes
- ⚡ **Loading States** - Skeleton screens and loading spinners
- 🎨 **Smooth Animations** - Framer Motion animations throughout

### User Account System
- 🔐 **Authentication** - Login and signup with mock authentication
- 👤 **User Profile** - Manage account information
- 📋 **Order History** - Track all your orders and their status
- 📍 **Address Book** - Save multiple shipping addresses
- ⚙️ **Account Settings** - Customize notifications and preferences

### Advanced Features
- 💾 **Persistent Storage** - Cart, wishlist, and preferences saved in localStorage
- 🔍 **Smart Search** - Real-time search across products
- 🏷️ **Category Filtering** - Filter by multiple categories
- 📊 **Sort Options** - Sort by price, rating, or name
- 📈 **Stock Management** - Real-time stock indicators
- 🎯 **Product Recommendations** - Related and featured products

## 🛠️ Technologies Used

- **React 18** - UI library with hooks
- **React Router v6** - Client-side routing
- **Context API** - Global state management
- **Framer Motion** - Animation library
- **React Hot Toast** - Toast notifications
- **Axios** - HTTP client (ready for API integration)
- **Vite** - Fast build tool and dev server
- **CSS3** - Custom styling with CSS variables

## Getting Started

### Installation

1. Navigate to the project directory:
```bash
cd ecommerce-website
```

2. Install dependencies (already installed):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit: `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 📁 Project Structure

```
ecommerce-website/
├── src/
│   ├── components/           # Reusable components
│   │   ├── Header.jsx       # Navigation with auth & theme toggle
│   │   ├── Footer.jsx       # Site footer
│   │   ├── ProductCard.jsx  # Product display card with wishlist
│   │   ├── ProductReviews.jsx # Review system
│   │   ├── AuthModal.jsx    # Login/Signup modal
│   │   ├── LoadingSpinner.jsx
│   │   └── SkeletonLoader.jsx
│   ├── pages/               # Page components
│   │   ├── Home.jsx         # Landing page
│   │   ├── Products.jsx     # Product catalog
│   │   ├── ProductDetail.jsx # Single product view
│   │   ├── Cart.jsx         # Shopping cart
│   │   ├── Checkout.jsx     # Checkout process
│   │   ├── Wishlist.jsx     # Saved products
│   │   └── Account.jsx      # User dashboard
│   ├── context/             # Context providers
│   │   ├── CartContext.jsx
│   │   ├── WishlistContext.jsx
│   │   ├── AuthContext.jsx
│   │   ├── ThemeContext.jsx
│   │   └── ReviewContext.jsx
│   ├── utils/               # Utility functions
│   │   └── toast.js         # Toast notification helpers
│   ├── data/                # Mock data
│   │   └── products.js
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles with CSS variables
├── public/                  # Static assets
├── index.html              # HTML template
├── vite.config.js          # Vite configuration
└── package.json            # Dependencies

```

## Features Breakdown

### Home Page
- Attractive hero section with call-to-action
- Featured products grid
- Feature highlights (free shipping, secure payment, etc.)

### Products Page
- Search functionality
- Category filtering
- Sort by name, price, or rating
- Product count display

### Product Detail
- Large product image
- Product information and features
- Quantity selector
- Add to cart functionality
- Stock status

### Shopping Cart
- View all cart items
- Update quantities
- Remove items
- Free shipping threshold indicator
- Order summary with totals

### Checkout
- Contact information form
- Shipping address form
- Payment information form
- Form validation
- Order summary sidebar

## Cart Features

- Add products to cart
- Update quantities (with stock limits)
- Remove items
- Clear entire cart
- Persistent storage (localStorage)
- Real-time total calculation
- Tax and shipping calculation

## Customization

### Adding Products
Edit `src/data/products.js` to add or modify products.

### Styling
Each component has its own CSS file for easy customization.

### Tax and Shipping
Modify calculations in:
- `src/pages/Cart.jsx`
- `src/pages/Checkout.jsx`

## 🎯 Key Features Breakdown

### 1. **Wishlist System**
- Heart icon on every product
- Persistent storage across sessions
- Dedicated wishlist page
- Quick add to cart from wishlist

### 2. **Review & Rating System**
- 5-star rating system
- Write detailed reviews
- Rating distribution chart
- Verified purchase badges
- Helpful review voting

### 3. **User Authentication**
- Email/Password login
- User registration
- Social login UI (Google, Facebook)
- Protected routes
- User dashboard

### 4. **Dark Mode**
- System-wide theme toggle
- Smooth transitions
- CSS variable-based theming
- Persistent theme preference

### 5. **Toast Notifications**
- Success messages
- Error handling
- Loading states
- Custom styled toasts

### 6. **Account Management**
- Profile information
- Order history with status tracking
- Saved addresses
- Notification preferences
- Account settings

## 🚀 Ready for Production

### Backend Integration
The app is structured to easily integrate with a backend:
- All API calls centralized in context providers
- Mock data easily replaceable
- Authentication ready for JWT tokens
- Order management prepared for real tracking

### Suggested Backend Stack
- **API**: Node.js + Express or Django REST
- **Database**: MongoDB or PostgreSQL
- **Authentication**: JWT or OAuth
- **Payment**: Stripe or PayPal
- **File Storage**: AWS S3 or Cloudinary

## 🎨 Customization Guide

### Colors & Branding
Edit `/src/index.css` to change the color scheme:
```css
:root {
  --primary-color: #3498db;
  --secondary-color: #2c3e50;
  --accent-color: #e74c3c;
}
```

### Adding New Products
Edit `/src/data/products.js`:
```javascript
{
  id: 13,
  name: "Your Product",
  category: "Category",
  price: 99.99,
  image: "image-url",
  description: "Description",
  rating: 4.5,
  stock: 10
}
```

### API Integration
Replace mock functions in context files:
```javascript
// Before
const login = (email, password) => {
  return { success: true, user: mockUser };
};

// After
const login = async (email, password) => {
  const response = await axios.post('/api/login', { email, password });
  return response.data;
};
```

## 📊 Performance Optimizations

- Lazy loading for images
- Code splitting with React.lazy
- Memoization for expensive computations
- Optimized re-renders with Context API
- CSS animations with GPU acceleration

## 🔒 Security Features

- Input validation on all forms
- XSS protection
- CSRF tokens ready
- Secure password handling (for real backend)
- Environment variable support

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📱 Mobile Features

- Touch-friendly UI
- Swipe gestures ready
- Mobile-optimized navigation
- Responsive images
- Fast load times

## 🎓 Learning Resources

This project demonstrates:
- React Hooks (useState, useEffect, useContext, custom hooks)
- Context API for state management
- React Router v6 navigation
- Form handling and validation
- Local storage integration
- Animation with Framer Motion
- Component composition
- CSS-in-JS patterns
- Responsive design principles

## 🤝 Contributing

Feel free to fork and improve! Areas for contribution:
- Additional payment methods
- More product categories
- Advanced search/filters
- Real-time chat support
- Product comparison feature
- Email notifications
- Social sharing

## 📄 Future Enhancements

- [ ] Backend API integration
- [ ] Real payment processing
- [ ] Admin dashboard
- [ ] Product inventory management
- [ ] Email order confirmations
- [ ] Advanced analytics
- [ ] Multi-language support
- [ ] Currency converter
- [ ] Product bundles/deals
- [ ] Loyalty program

## License

MIT License - Feel free to use this project for learning or commercial purposes.

## Author

Built with ❤️ using React
