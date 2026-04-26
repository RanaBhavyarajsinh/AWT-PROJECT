# RB E-Commerce React Application

This is the React version of the RB E-Commerce application. All HTML files have been converted to React components.

## File Mappings

- `index.html` → `users.jsx` (Home page)
- `login.html` → `user_login.jsx` (User login page)
- `register.html` → `user_reg.jsx` (User registration page)
- `products.html` → `products.jsx` (Products listing)
- `p1details.html` → `p1.jsx` (Smartphone details)
- `p2details.html` → `p2.jsx` (Laptop details)
- `p3details.html` → `p3.jsx` (Headphones details)
- `cart.html` → `cart.jsx` (Shopping cart)

## Project Structure

```
d:\AWT PROJECT\
├── users.jsx                 # Home page component
├── user_login.jsx            # Login component
├── user_reg.jsx              # Registration component
├── products.jsx              # Products listing component
├── p1.jsx                    # Product 1 (Smartphone) details
├── p2.jsx                    # Product 2 (Laptop) details
├── p3.jsx                    # Product 3 (Headphones) details
├── cart.jsx                  # Shopping cart component
├── App.jsx                   # Main app with routing
├── main.jsx                  # React app entry point
├── App.css                   # Global styles (optional)
├── styles/
│   ├── users.css             # Home page styles
│   ├── user_login.css        # Login page styles
│   ├── user_reg.css          # Registration page styles
│   ├── products.css          # Products page styles
│   ├── productDetails.css    # Product details styles
│   └── cart.css              # Cart page styles
├── package.json              # Project dependencies
├── vite.config.js            # Vite configuration
└── index_new.html            # HTML entry file
```

## Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

## Features

- ✅ Converted all 8 HTML files to React functional components
- ✅ Implemented form validation (login & registration)
- ✅ Product display with filtering
- ✅ Shopping cart functionality
- ✅ React Router for navigation
- ✅ Responsive CSS styling
- ✅ State management with React hooks

## Components Overview

### Users (users.jsx)
- Home page with welcome banner
- Navigation to products
- "Start Shopping" button

### UserLogin (user_login.jsx)
- Email and password login form
- Form validation
- Show/hide password toggle
- Link to registration page

### UserReg (user_reg.jsx)
- Complete registration form with validation
- Full name, email, phone, password, gender, and address fields
- Password confirmation check
- Link to login page

### Products (products.jsx)
- Display all 3 products in a grid
- Product cards with images and descriptions
- View button for each product

### P1, P2, P3 (p1.jsx, p2.jsx, p3.jsx)
- Individual product detail pages
- Product description and specifications
- Price display
- Add to Cart button

### Cart (cart.jsx)
- Shopping cart page
- Empty cart message
- Continue Shopping button

## Navigation Mapping

- Home → `/`
- Login → `/login`
- Register → `/register`
- Products → `/products`
- Product 1 Detail → `/p1`
- Product 2 Detail → `/p2`
- Product 3 Detail → `/p3`
- Cart → `/cart`

## Notes

- All original HTML styling has been preserved and converted to CSS modules
- Form validations from original HTML are now implemented as React state handlers
- Navigation links use React Router instead of href attributes
- The application is fully responsive and mobile-friendly
