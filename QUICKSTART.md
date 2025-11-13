# Quick Start Guide - ShopHub

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies
```bash
cd ecommerce-website
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
Visit `http://localhost:5173`

That's it! You're ready to explore. 🎉

## 🎯 First Steps

### 1. Browse Products
- Click "Products" in the navigation
- Use search to find items
- Filter by category
- Sort products

### 2. Try the Features

#### Add to Cart
1. Click on any product
2. Adjust quantity
3. Click "Add to Cart"
4. View cart icon update with count

#### Create Account
1. Click "Sign Up" button
2. Fill in details (any email format works)
3. Click "Sign Up"
4. You're logged in!

#### Add to Wishlist
1. Click the heart icon on any product
2. View your wishlist in the header
3. Click the heart icon in navigation

#### Write a Review
1. Go to any product detail page
2. Scroll to reviews section
3. Click "Write a Review"
4. Submit your review

#### Toggle Dark Mode
1. Click the moon/sun icon in header
2. Watch the entire site theme change

#### Complete a Purchase
1. Add items to cart
2. Click "Proceed to Checkout"
3. Fill in shipping details
4. Complete order
5. View order in your account

## 📱 Test Responsive Design

### Desktop (1400px+)
- Multi-column product grids
- Sticky sidebars
- Hover effects
- Dropdown menus

### Tablet (768px - 1400px)
- 2-column layouts
- Touch-optimized
- Adjusted spacing

### Mobile (<768px)
- Hamburger menu
- Single column
- Touch-friendly buttons
- Optimized images

## 🎨 Customize the App

### Change Colors
Edit `src/index.css`:
```css
:root {
  --primary-color: #3498db; /* Your brand color */
  --secondary-color: #2c3e50;
}
```

### Add Products
Edit `src/data/products.js`:
```javascript
{
  id: 13,
  name: "New Product",
  category: "Electronics",
  price: 149.99,
  image: "https://your-image-url.com",
  description: "Product description",
  rating: 4.5,
  stock: 20
}
```

### Modify Site Name
Edit `src/components/Header.jsx`:
```javascript
<h1>🛍️ Your Store Name</h1>
```

## 🧪 Test Different Scenarios

### Scenario 1: New User Journey
1. Browse as guest
2. Add items to cart
3. Sign up during checkout
4. Complete purchase
5. Check order in account

### Scenario 2: Returning User
1. Login with existing account
2. Browse products
3. Add to wishlist
4. Write a review
5. Make purchase

### Scenario 3: Mobile Shopper
1. Resize browser to mobile
2. Use hamburger menu
3. Browse products
4. Add to cart
5. Checkout on mobile

## 🔍 Explore Key Pages

### Homepage (/)
- Hero section
- Featured products
- Feature highlights

### Products (/products)
- All products grid
- Search bar
- Filter by category
- Sort options

### Product Detail (/product/:id)
- Product information
- Image display
- Add to cart
- Reviews section

### Cart (/cart)
- Cart items
- Quantity controls
- Order summary
- Checkout button

### Wishlist (/wishlist)
- Saved products
- Quick add to cart
- Remove items

### Account (/account)
- Profile info
- Order history
- Settings
- Address book

## ⚡ Quick Commands

### Development
```bash
npm run dev          # Start dev server
```

### Build
```bash
npm run build        # Build for production
npm run preview      # Preview production build
```

## 💡 Tips & Tricks

### Tip 1: Keyboard Shortcuts
- `Esc` - Close modals
- `Tab` - Navigate forms

### Tip 2: Developer Tools
- Open React DevTools to inspect components
- Check Context values in Components tab
- Monitor localStorage in Application tab

### Tip 3: Reset Data
Clear localStorage to reset cart, wishlist, and user data:
```javascript
localStorage.clear()
```

### Tip 4: Test Authentication
Default login credentials (mock):
- Any email format: `user@example.com`
- Any password: `password123`

### Tip 5: Performance Testing
- Open Lighthouse in Chrome DevTools
- Run audit for Performance, Accessibility, SEO
- Check Network tab for load times

## 🐛 Troubleshooting

### Issue: Vite not starting
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Issue: Port already in use
Change port in `vite.config.js`:
```javascript
export default defineConfig({
  server: {
    port: 3000 // Your preferred port
  }
})
```

### Issue: Dark mode not working
- Check browser localStorage
- Clear cache and reload
- Toggle theme button again

## 📚 Learn More

### Understand the Code
1. Start with `App.jsx` - main component
2. Review context files in `src/context/`
3. Check page components in `src/pages/`
4. Explore reusable components in `src/components/`

### Follow Best Practices
- Components are organized by feature
- Contexts handle global state
- CSS is modular per component
- Utilities are in separate folder

### Extend Functionality
1. Add new context for features
2. Create new page components
3. Build reusable components
4. Add utility functions

## 🎓 Next Steps

1. ✅ Explore all features
2. ✅ Customize the design
3. ✅ Add your own products
4. ✅ Test responsiveness
5. ✅ Review the code
6. ⬜ Connect to backend API
7. ⬜ Add payment processing
8. ⬜ Deploy to production

## 📞 Need Help?

- Check `README.md` for detailed documentation
- Review `FEATURES.md` for complete feature list
- Examine component files for implementation details

Happy coding! 🚀
