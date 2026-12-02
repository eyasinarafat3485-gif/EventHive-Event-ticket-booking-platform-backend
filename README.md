
# EventHive – Event & Ticket Booking Platform

A RESTful backend API for managing community events and ticket bookings. Users can register, log in, explore events, book tickets, and manage their bookings. Organizers can create, update, and manage their own events.

## Live Project

- **Live Backend URL:** https://event-hive-six-swart.vercel.app/
- **GitHub Repository:** https://github.com/eyasinarafat3485-gif/EventHive-Event-ticket-booking-platform-backend

## Features

- User registration and login with JWT authentication
- Role-based access control (Attendee and Organizer)
- Create, update, search, and delete events
- View all events and individual event details
- Book multiple tickets
- Automatic ticket price calculation
- Seat availability management
- View personal booking history
- Cancel bookings and restore available seats
- Event ownership verification
- Centralized error handling
- Database transactions for booking operations

## Technology Stack

- Node.js
- TypeScript
- Express.js 5
- PostgreSQL (NeonDB)
- node-postgres (`pg`)
- JSON Web Token (JWT)
- bcrypt

## Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/eyasinarafat3485-gif/EventHive-Event-ticket-booking-platform-backend.git
```

### 2. Navigate to the project directory

```bash
cd EventHive-Event-ticket-booking-platform-backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

```env
PORT=5000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
```

### 5. Run the application

```bash
npm run dev
```

## API Documentation

**Base URL:** `/api/v1`

### Authentication

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/auth/signup` | Public | Register a new user |
| POST | `/auth/login` | Public | User login |

#### Signup Request

```json
{
  "name": "Sarah Connor",
  "email": "sarah@example.com",
  "password": "securePassword123",
  "role": "organizer"
}
```

The `role` field is optional and defaults to `attendee`.

#### Login Request

```json
{
  "email": "sarah@example.com",
  "password": "securePassword123"
}
```

### Events

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/events` | Organizer | Create an event |
| GET | `/events` | Public | Get all events |
| GET | `/events/:id` | Public | Get event details |
| PATCH | `/events/:id` | Event owner | Update an event |
| DELETE | `/events/:id` | Event owner | Delete an event |

#### Create Event Request

```json
{
  "title": "TypeScript Workshop",
  "description": "Learn advanced TypeScript concepts.",
  "category": "tech",
  "date": "2026-12-10T10:00:00.000Z",
  "location": "Dhaka Tech Hub",
  "total_seats": 50,
  "price": 1500
}
```

#### Search Events

```http
GET /api/v1/events?search=TypeScript
```

#### Update Event Request

```json
{
  "title": "TypeScript Masterclass",
  "total_seats": 60
}
```

### Bookings

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/bookings` | Authenticated | Book event tickets |
| GET | `/bookings` | Authenticated | Get personal bookings |
| PATCH | `/bookings/:id/cancel` | Booking owner | Cancel a booking |

#### Book Tickets Request

```json
{
  "event_id": 1,
  "tickets_booked": 2
}
```

The total price is calculated automatically based on the event price and ticket quantity.

## Authentication

Protected endpoints require a JWT token in the Authorization header.

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

The API also accepts a raw JWT token without the `Bearer` prefix.

## Business Rules

- Only organizers can create events.
- Organizers can update and delete only their own events.
- Organizers cannot book tickets for their own events.
- Users cannot book tickets for events that have already passed.
- Tickets can only be booked when sufficient seats are available.
- Available seats are updated automatically after booking.
- Event capacity cannot be reduced below confirmed tickets sold.
- Existing bookings keep their original total price after an event price update.
- Events with confirmed bookings cannot be deleted.
- Cancelling a booking restores the reserved seats.
- Already cancelled bookings cannot be cancelled again.

## HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | Request successful |
| 201 | Resource created |
| 400 | Invalid input or business rule violation |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Resource not found |
| 409 | Conflict |
| 500 | Internal server error |

## Technical Interview Video

**Video Link:** https://drive.google.com/file/d/1r0jXcoFLC-3J5v1eicGpVpxbjf1ZeGkv/view

The video covers two technical questions(JWT Authentication Flow & Role-Based Authorization) from the assignment requirements.

## Author

**Md. Eyasin Arafat**

- GitHub: https://github.com/eyasinarafat3485-gif
- LinkedIn: https://www.linkedin.com/in/md-eyasin-arafat-webdev
- Portfolio: https://eyasinarafat.bengalit.com.bd/
