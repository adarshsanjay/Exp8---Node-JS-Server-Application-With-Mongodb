# Apartment Maintenance Billing Portal

A full-stack web application for managing apartment maintenance bills, payments, and resident information. Built with Node.js, Express, MongoDB, and React.

## Features

- **Resident Portal**: View bills, make payments, track payment history, and view apartment details
- **Admin Portal**: Manage apartments, create bills, assign residents, view all payments and bills
- **User Management**: Admin can create and manage resident accounts
- **Billing System**: Create monthly maintenance bills with multiple charge types (maintenance, water, electricity, parking, etc.)
- **Payment Tracking**: Record and track payments with multiple payment methods
- **Bill Status**: Automatic status updates (pending, paid, overdue)

## Prerequisites

- Node.js 18+
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## Backend Setup

1. Navigate to the server directory:
```bash
cd server
npm install
```

2. Create a `.env` file in the `server/` directory:
```env
MONGO_URI=mongodb://127.0.0.1:27017/apartment_billing
# Or for MongoDB Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/apartment_billing

JWT_SECRET=change_this_to_a_long_random_secret_key
PORT=4000

# Optional: Seed script credentials
SEED_ADMIN_EMAIL=admin@example.com
SEED_ADMIN_PASSWORD=Admin@123
SEED_RESIDENT_EMAIL=resident@example.com
SEED_RESIDENT_PASSWORD=Resident@123
```

3. Seed the database with sample data:
```bash
npm run seed
```

This will create:
- Admin user (admin@example.com / Admin@123)
- Multiple resident users
- Sample apartments
- Sample bills and payments

4. Start the backend server:
```bash
npm run dev
# Server runs on http://localhost:4000
# Health check: http://localhost:4000/api/health
```

## Frontend Setup

1. Navigate to the client directory:
```bash
cd client
npm install
```

2. Create a `.env` file in the `client/` directory (if not exists):
```env
VITE_API_URL=http://localhost:4000
```

3. Start the development server:
```bash
npm run dev
# Frontend runs on http://localhost:5173 (or the port Vite assigns)
```

## Project Structure

```
├── server/
│   ├── src/
│   │   ├── models/          # MongoDB models (User, Apartment, Bill, Payment)
│   │   ├── routes/          # API routes (auth, apartments, bills, payments)
│   │   ├── middleware/      # Authentication and error handling
│   │   ├── utils/           # Database connection and utilities
│   │   ├── app.js           # Express app configuration
│   │   └── server.js        # Server entry point
│   └── scripts/
│       └── seed.js          # Database seeding script
│
└── client/
    ├── src/
    │   ├── pages/
    │   │   ├── admin/       # Admin dashboard components
    │   │   ├── client/      # Resident dashboard components
    │   │   ├── App.jsx      # Landing page
    │   │   ├── Login.jsx    # Login pages
    │   │   └── Register.jsx # Registration page
    │   ├── api.js           # API client functions
    │   ├── main.jsx         # React app entry point
    │   └── styles.css       # Global styles
    └── vite.config.js       # Vite configuration
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new resident
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user info

### Apartments (Requires Auth)
- `GET /api/apartments` - Get all apartments (admin) or resident's apartment
- `GET /api/apartments/:id` - Get apartment by ID
- `POST /api/apartments` - Create apartment (admin only)
- `PUT /api/apartments/:id` - Update apartment (admin only)
- `DELETE /api/apartments/:id` - Delete apartment (admin only)
- `POST /api/apartments/:id/assign-resident` - Assign resident to apartment (admin only)

### Bills (Requires Auth)
- `GET /api/bills` - Get all bills (admin) or resident's bills
- `GET /api/bills/:id` - Get bill by ID
- `POST /api/bills` - Create bill (admin only)
- `PUT /api/bills/:id` - Update bill (admin only)
- `DELETE /api/bills/:id` - Delete bill (admin only)

### Payments (Requires Auth)
- `GET /api/payments` - Get all payments (admin) or resident's payments
- `GET /api/payments/:id` - Get payment by ID
- `POST /api/payments` - Create payment (admin and residents)
- `PUT /api/payments/:id` - Update payment (admin only)
- `DELETE /api/payments/:id` - Delete payment (admin only)

### Admin (Requires Admin Role)
- `GET /api/admin/users` - Get all users
- `POST /api/admin/users` - Create user

## Default Credentials

After running the seed script:

**Admin:**
- Email: `admin@example.com`
- Password: `Admin@123`

**Residents:**
- Email: `resident@example.com`
- Password: `Resident@123`
- Other sample residents: `john@example.com`, `jane@example.com`, `bob@example.com`, `alice@example.com`
- Password for all: `Resident@123`

## Features in Detail

### Resident Dashboard
- **My Apartment**: View assigned apartment details
- **My Bills**: View all bills with status (pending, paid, overdue)
- **My Payments**: View payment history
- **Make Payment**: Record payments for bills

### Admin Dashboard
- **Apartments**: Create, update, delete apartments and assign residents
- **Bills**: Create monthly maintenance bills with various charges
- **Payments**: View all payments across all residents
- **Users**: Create and manage user accounts

## Technologies Used

- **Backend**: Node.js, Express.js, MongoDB (Mongoose)
- **Frontend**: React, React Router, Bootstrap 5
- **Authentication**: JWT (JSON Web Tokens)
- **Build Tool**: Vite

## Development

- Backend uses nodemon for auto-reload during development
- Frontend uses Vite for fast HMR (Hot Module Replacement)
- MongoDB connection is handled via Mongoose

## Notes

- Ensure MongoDB is running before starting the backend
- Update `MONGO_URI` in `.env` if using MongoDB Atlas
- JWT tokens are stored in localStorage on the client side
- Bill status is automatically updated based on payments and due dates

## License

This project is for educational purposes.
