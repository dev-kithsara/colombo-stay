# ColomboStay

ColomboStay is a full-stack boarding-house discovery platform for Sri Lanka. Tenants can browse verified listings by location, price and room type, while administrators can securely manage the listing catalogue.

## Highlights

- Cartoon-inspired, responsive Sri Lankan visual theme
- Search, room-type filters, sorting and grid/list layouts
- Listing details with amenities and direct WhatsApp/contact actions
- MongoDB Atlas-backed boarding listings with repeatable demo seeding
- JWT-protected admin authentication and operational dashboard
- Listing moderation: create, edit, hide/show and delete listings
- Admin-user management: create additional admins and enable/disable accounts
- Dashboard statistics for active, hidden and recently added listings

## Tech Stack

- Frontend: React, Vite, React Router, Tailwind CSS, React Icons
- Backend: Node.js, Express, MongoDB Atlas, Mongoose
- Security: bcrypt password hashing and JSON Web Tokens

## Project Structure

```text
colombo-stay/
├── colombo-stay-frontend/   # React application
├── colombo-stay-backend/    # Express API and MongoDB models
└── README.md
```

## Local Setup

### 1. Configure the backend

```bash
cd colombo-stay-backend
copy .env.example .env
npm install
```

Update `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env`. Never commit this file.

### 2. Create the administrator and demo listings

```bash
npm run bootstrap:admin
npm run seed
```

The seed command is safe to run repeatedly. It updates demo records by title without duplicating them.

### 3. Start the API

```bash
npm run dev
```

The API runs at `http://localhost:5000`.

### 4. Start the frontend

Open a separate terminal:

```bash
cd colombo-stay-frontend
npm install
npm run dev
```

Open `http://localhost:5173` in the browser.

## Admin Login

Open `http://localhost:5173/admin` and use the credentials configured in `colombo-stay-backend/.env`.

Local development defaults:

```text
Email:    admin@colombostay.lk
Password: ColomboStay@2026!
```

The Admin Dashboard provides three operational views:

- **Overview**: listing and administrator counts, plus recent listings
- **Listings**: create, edit, hide/show and delete boarding-house listings
- **Admin Users**: add another administrator and enable or disable an account

Hidden listings are excluded from the public catalogue but remain available to administrators. All dashboard operations require an admin JWT token. Administrators cannot disable their own signed-in account.

For any public deployment, change the default admin password and `JWT_SECRET` before starting the server.

## Deploying on Vercel

This repository includes `vercel.json` so the React frontend and Express API deploy together. Vercel serves the frontend and sends `/api/*` requests to the serverless API function.

1. In Vercel, import `dev-kithsara/colombo-stay` and select `main` as the production branch.
2. Keep the project root as the repository root. Do not select `colombo-stay-frontend` as the root directory.
3. In **Settings -> Environment Variables**, add these variables for both Production and Preview:

```text
MONGODB_URI=<your MongoDB Atlas connection string>
JWT_SECRET=<a long random secret>
```

4. Redeploy the `main` branch after saving the variables.

The `.env` file is intentionally excluded from Git. Never paste database passwords or JWT secrets into source files, GitHub, or this README.

## API Overview

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/boardings` | Public | Browse all listings |
| `GET` | `/api/boardings/:id` | Public | Read one listing |
| `POST` | `/api/auth/login` | Public | Sign in as admin |
| `GET` | `/api/auth/me` | Admin | Validate current session |
| `GET` | `/api/admin/dashboard` | Admin | Dashboard statistics and recent listings |
| `GET` | `/api/admin/users` | Admin | List administrator accounts |
| `POST` | `/api/admin/users` | Admin | Create an administrator account |
| `PATCH` | `/api/admin/users/:id` | Admin | Update an administrator account |
| `GET` | `/api/boardings/admin/all` | Admin | View all listings, including hidden listings |
| `POST` | `/api/boardings` | Admin | Create a listing |
| `PUT` | `/api/boardings/:id` | Admin | Update a listing |
| `DELETE` | `/api/boardings/:id` | Admin | Delete a listing |

Send the admin token with protected requests:

```http
Authorization: Bearer <token>
```

## Available Scripts

Backend:

```bash
npm run dev              # Run API with nodemon
npm run start            # Run API normally
npm run seed             # Seed/update demo boarding records
npm run bootstrap:admin  # Create or update the admin account
```

Frontend:

```bash
npm run dev     # Run the Vite development server
npm run build   # Produce a production build
npm run lint    # Run ESLint
```

## Security Notes

- `.env` files are ignored by Git and must remain private.
- Use a long random `JWT_SECRET` in production.
- Change the documented local default password before deploying publicly.
- Admin-only endpoints reject requests without a valid Bearer token.
