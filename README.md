# Slot Booking System

A simple backend application that allows users to create, view, and book time slots.  
The system prevents double booking and manages slot availability efficiently.

---

## Features
- Create time slots
- View available slots
- Book a slot
- Prevent double booking

---

## Tech Stack
- Node.js
- Express.js
- SQLite
- Postman (for API testing)

---

## API Endpoints

### Create a Slot
POST /api/slots

Request Body:
{
  "date": "2026-01-20",
  "time": "10:00 AM"
}

---

### Get Available Slots
GET /api/slots

---

### Book a Slot
POST /api/book/:id

Example:
POST /api/book/1

---

## How to Run the Project Locally

1. Clone the repository
2. Open terminal in project folder
3. Install dependencies:
   npm install
4. Start the server:
   node server.js
5. Server will run on:
   http://localhost:5000

---

## Learning Outcomes
- REST API development using Express
- Database integration using SQLite
- Backend logic implementation
- API testing using Postman
- Git and GitHub workflow
