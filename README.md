# Dora Buzzi Café

Dora Buzzi Café is a modern, full-stack web application designed for a café business. It provides a seamless experience for customers to browse the menu, add items to their cart, place orders, and pay securely. It also includes an admin dashboard for managing menu items and tracking customer orders.

## Features
- **Menu Browsing**: Customers can browse available food and beverages.
- **Shopping Cart**: Fully functional cart to add, remove, and update quantities.
- **Order Placement**: Place orders with specified pickup times.
- **Payment Feature**: Integrated payment system simulation to mark orders as paid.
- **Admin Dashboard**: Manage menu items (add/edit/delete) and track order statuses.
- **Authentication**: Secure JWT-based user registration and login with role-based access.

## Tech Stack
- **Frontend**: React.js, React Router DOM, Context API, Axios.
- **Backend**: Node.js, Express.js.
- **Database**: PostgreSQL (using the `pg` package with raw SQL).

## Project Structure
```
dora-buzzi-cafe/
├── backend/       # Node.js + Express backend
│   ├── config/    # Database configuration
│   ├── controllers/ # Route controllers
│   ├── routes/    # Express API routes
│   ├── schema.sql # PostgreSQL schema definition
│   └── server.js  # Entry point
├── frontend/      # React.js frontend
│   ├── public/
│   └── src/       # Components, Pages, Context, etc.
```

## Setup Instructions

### 1. Database Setup (PostgreSQL)
1. Ensure PostgreSQL is installed and running on your system.
2. Create a new database for the project (e.g., `dora_buzzi_db`).
3. Run the SQL script to create the necessary tables:
   ```bash
   psql -U your_username -d dora_buzzi_db -f backend/schema.sql
   ```

### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend/` directory and add the following configuration:
   ```env
   PORT=5000
   JWT_SECRET=your_super_secret_key
   PGUSER=postgres
   PGHOST=localhost
   PGDATABASE=dora_buzzi_db
   PGPASSWORD=your_postgres_password
   PGPORT=5432
   ```
4. Start the backend server:
   ```bash
   npm run dev    # For development mode
   # OR
   npm start      # For production mode
   ```

### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. (Optional) Configure the API base URL. Create a `.env` file in the `frontend/` directory if your backend runs on a different port:
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```
4. Start the frontend application:
   ```bash
   npm start
   ```

### 4. Default Admin Access
To access the Admin Dashboard, register a new account on the frontend. Then, using a PostgreSQL client (like pgAdmin or psql), manually update that user's role to `admin`:
```sql
UPDATE users SET role = 'admin' WHERE email = 'your_email@example.com';
```
