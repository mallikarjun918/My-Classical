# MERN Stack E-Commerce Platform Setup Guide & To-Do List

This document contains the complete blueprint for building a modern, professional full-stack E-commerce website similar to Nike/Amazon.

## 1. Complete Folder Structure

```text
project-root/
│
├── frontend/                 # React + Vite application
│   ├── public/               # Static assets
│   ├── src/
│   │   ├── assets/           # Images, SVGs
│   │   ├── components/       # Reusable React components
│   │   │   ├── common/       # Navbar, Footer, Buttons, Inputs
│   │   │   ├── product/      # ProductCard, ProductList, Review
│   │   │   ├── admin/        # Admin dashboard components
│   │   │   └── ui/           # Loaders, Modals, Toasts
│   │   ├── context/          # React Context (Auth, Cart, Theme)
│   │   ├── hooks/            # Custom hooks (useAuth, useCart)
│   │   ├── pages/            # Page components (Home, Shop, Cart, Checkout)
│   │   ├── services/         # API call wrappers (Axios)
│   │   ├── store/            # Redux Toolkit / Zustand store
│   │   ├── utils/            # Helper functions (formatCurrency, validation)
│   │   ├── App.jsx           # Root React component
│   │   ├── index.css         # Global styles (Tailwind)
│   │   └── main.jsx          # React entry point
│   ├── .env                  # Frontend environment variables
│   ├── tailwind.config.js    # Tailwind setup
│   └── vite.config.js        # Vite config
│
└── backend/                  # Node.js + Express application
    ├── src/
    │   ├── config/           # DB connection, Cloudinary, Stripe config
    │   ├── controllers/      # Route logic (auth, products, orders)
    │   ├── middlewares/      # Auth (JWT), Error handling, File upload (Multer)
    │   ├── models/           # Mongoose schemas
    │   ├── routes/           # Express routes
    │   ├── utils/            # Helpers (token generator, password hash)
    │   └── server.js         # Entry point for backend
    ├── .env                  # Backend environment variables
    └── package.json          # Backend dependencies
```

## 2. All Frontend Pages

### Public Pages
- `Home` - Hero banner, featured products, categories, AI recommendations.
- `Shop` - Paginated product listing with filters and sorting.
- `ProductDetails` - Image gallery, details, reviews, related products.
- `Cart` - Shopping cart, quantity updates, order summary.
- `Checkout` - Shipping details, payment gateway integration.
- `OrderSuccess` - Confirmation page with order ID.
- `Login` / `Register` - User authentication forms.

### Protected Pages (User)
- `ProfileDashboard` - User details, update info.
- `OrderHistory` - List of past orders with status.
- `Wishlist` - Saved products.

### Admin Pages (Protected - Admin Only)
- `AdminDashboard` - Sales charts, key metrics.
- `ProductManagement` - Add/Edit/Delete products, upload images.
- `OrderManagement` - View all orders, update status (Processing, Shipped, Delivered).
- `UserManagement` - View registered users, block/unblock.

## 3. Backend APIs

### Auth Routes (`/api/auth`)
- `POST /register` - Register user
- `POST /login` - Login user (returns JWT)
- `GET /me` - Get current user profile

### Product Routes (`/api/products`)
- `GET /` - Get all products (with pagination & filters)
- `GET /:id` - Get single product details
- `POST /` - Add product (Admin only)
- `PUT /:id` - Update product (Admin only)
- `DELETE /:id` - Delete product (Admin only)
- `POST /:id/reviews` - Add a review
- `GET /recommendations` - AI/Content-based recommendations

### Order Routes (`/api/orders`)
- `POST /` - Create new order
- `GET /myorders` - Get logged-in user's orders
- `GET /` - Get all orders (Admin only)
- `PUT /:id/pay` - Update order to paid
- `PUT /:id/deliver` - Update order to delivered (Admin only)

### Payment Routes (`/api/payments`)
- `POST /stripe/create-session` - Initialize Stripe checkout

## 4. Database Schemas (Mongoose)

**User Schema:**
`name, email, password, role (enum: user, admin), avatar, timestamps`

**Product Schema:**
`name, description, price, category, images (array of URLs), countInStock, rating, numReviews, isFeatured, timestamps`

**Order Schema:**
`user (ref User), orderItems (array), shippingAddress, paymentMethod, paymentResult, taxPrice, shippingPrice, totalPrice, isPaid, paidAt, isDelivered, deliveredAt, timestamps`

**Review Schema:**
`user (ref User), name, rating, comment, timestamps`

## 5. Authentication Flow

1. User submits Login/Register form.
2. Backend verifies credentials and returns a signed JWT.
3. Frontend stores JWT in localStorage / cookies.
4. Frontend updates global Auth context to reflect logged-in state.
5. For protected routes, React Router checks the Auth context.
6. For API calls, Axios interceptor attaches `Authorization: Bearer <token>`.
7. Backend `protect` middleware verifies JWT before allowing access.

## 6. Deployment Steps

### Frontend (Vercel)
1. Commit code to GitHub.
2. Link repository to Vercel.
3. Set Build Command: `npm run build` and Output Directory: `dist`.
4. Add `.env` variables to Vercel project settings.
5. Deploy.

### Backend (Render)
1. Push backend code to GitHub.
2. Create a new Web Service on Render.
3. Set Build Command: `npm install` and Start Command: `npm start`.
4. Add `.env` variables (MongoDB URI, JWT Secret, Cloudinary keys, etc.).
5. Deploy.

### Database
- Use MongoDB Atlas to host a free cluster.
- Whitelist IP addresses (allow access from anywhere `0.0.0.0/0` for Render).

## 7. README.md (Structure)
- Project Title & Badges
- Description
- Tech Stack
- Key Features
- Environment Variables
- Local Installation Guide
- API Reference
- License & Author

## 8. Environment Variable Setup

**Backend `.env`:**
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
JWT_EXPIRE=30d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
STRIPE_SECRET_KEY=your_stripe_secret
FRONTEND_URL=http://localhost:5173
```

**Frontend `.env`:**
```env
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLIC_KEY=your_stripe_public_key
```

## 9. Dummy Product Data
To kickstart the DB, create a `backend/data/products.js` file with objects like:
```javascript
{
  name: 'Nike Air Max 2024',
  price: 129.99,
  description: 'Premium running shoes with responsive cushioning.',
  images: ['https://example.com/shoe.jpg'],
  category: 'Footwear',
  countInStock: 50,
  rating: 4.8,
  numReviews: 12,
  isFeatured: true
}
```
Create a seeding script `backend/src/seeder.js` to clear DB and insert these products.

## 10. Step-by-Step Installation Guide

1. **Clone Repo:**
   `git clone <repository_url>`
   `cd project-root`

2. **Backend Setup:**
   `cd backend`
   `npm install`
   Create `.env` file and fill variables.
   `npm run dev` (Starts backend on port 5000)

3. **Frontend Setup:**
   `cd ../frontend`
   `npm install`
   Create `.env` file and fill variables.
   `npm run dev` (Starts frontend on port 5173)

4. **Access the App:**
   Open `http://localhost:5173` in your browser.
