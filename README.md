# 🔧 Worko - Local Service Marketplace

> Trusted local electricians, plumbers, mechanics at your doorstep — Bulao Expert, Chutki Mein!

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Tailwind CSS + React Router |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT (JSON Web Token) |
| Icons | React Icons |
| Notifications | React Hot Toast |

---

## 📁 Project Structure

```
worko/
├── backend/
│   ├── config/db.js            → MongoDB connection
│   ├── models/
│   │   ├── User.js             → Customer + Provider model
│   │   ├── ServiceRequest.js   → Service request lifecycle
│   │   └── Rating.js           → Ratings & reviews
│   ├── controllers/            → Business logic
│   ├── routes/                 → API endpoints
│   ├── middleware/auth.js      → JWT + role-based auth
│   ├── seed.js                 → Demo data seeder
│   ├── server.js               → Express app entry point
│   └── .env                    → Environment variables
│
└── frontend/
    └── src/
        ├── context/AuthContext.jsx  → Global auth state + axios
        ├── pages/
        │   ├── Home.jsx             → Landing page (matches UI design)
        │   ├── Login.jsx            → Login form
        │   ├── Register.jsx         → Customer + Provider signup
        │   ├── Search.jsx           → Provider search with filters
        │   ├── ProviderProfile.jsx  → Public profile + request service
        │   ├── CustomerDashboard.jsx → Customer request management
        │   └── ProviderDashboard.jsx → Provider dashboard + availability
        └── components/
            └── Navbar.jsx           → Responsive navigation
```

---

## 🚀 Setup & Run

### Prerequisites
- Node.js v16+
- MongoDB (local or Atlas)

### 1. Clone & Setup Backend

```bash
cd worko/backend
npm install
npm run dev
```

### 2. Seed Demo Data

```bash
# In backend folder
node seed.js
```

This creates demo accounts:
- **Customer:** `9999999901` / `pass123`
- **Premium Provider (Electrician):** `9999999902` / `pass123`
- Plus 6 more providers in different categories

### 3. Setup Frontend

```bash
cd worko/frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`
Backend API at: `http://localhost:5000`

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register customer or provider |
| POST | `/api/auth/login` | Login (returns JWT) |
| GET | `/api/auth/me` | Get current user profile |

### Providers
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/providers` | List providers with filters |
| GET | `/api/providers/:id` | Get provider profile |
| PUT | `/api/providers/availability` | Toggle availability (Provider) |
| PUT | `/api/providers/profile` | Update profile (Provider) |

**Query params for GET /providers:**
- `service` - Filter by service category
- `area` - Filter by area (partial match)
- `name` - Search by name
- `available` - Only available providers

### Requests
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/requests` | Create service request (Customer) |
| GET | `/api/requests` | Get own requests |
| PUT | `/api/requests/:id/status` | Update request status |

**Status transitions:**
- Provider: `pending → accepted/cancelled`, `accepted → ongoing/cancelled`, `ongoing → completed`
- Customer: `pending → cancelled`

### Ratings
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/ratings` | Submit rating (after completed) |
| GET | `/api/ratings/provider/:id` | Get provider's reviews |

### Subscription
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/subscription/upgrade` | Upgrade to Premium (Provider) |
| GET | `/api/subscription/status` | Check premium status |

---

## 🧪 Testing Full Flow (Two browsers)

1. **Browser 1 (Customer):** Login as `9999999901`
2. **Browser 2 (Provider):** Login as `9999999902` (incognito)
3. Customer → Search → Select Rajesh Kumar → Request Service
4. Provider Dashboard → Accept the request
5. Customer dashboard → Call/WhatsApp icons now visible!
6. Provider → Mark Ongoing → Mark Completed
7. Customer → Rate Provider ⭐

---

## 💰 Key Features

- ✅ Role-based JWT authentication
- ✅ Provider search with filters (service, area, name, availability)
- ✅ Premium providers shown first in search
- ✅ Service request lifecycle (pending → accepted → ongoing → completed)
- ✅ Contact number hidden until request accepted
- ✅ Call & WhatsApp integration
- ✅ Rating & review system (auto-updates avg rating)
- ✅ Availability toggle
- ✅ Premium subscription (₹299/mo mock)
- ✅ Separate customer & provider dashboards
- ✅ Responsive UI matching the design

---

## 🚀 Deployment

**Backend:** Railway / Render / AWS EC2
```
# Set these env vars in production:
MONGO_URI=mongodb+srv://...  # MongoDB Atlas
JWT_SECRET=strong_random_secret
FRONTEND_URL=https://yourfrontend.vercel.app
NODE_ENV=production
```

**Frontend:** Vercel / Netlify
```
# Build command: npm run build
# Output directory: dist
# Set env: VITE_API_URL=https://yourbackend.railway.app
```

---

## 💬 Contact & Support

Made with ❤️ for Jaipur's local service ecosystem.
