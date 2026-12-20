# Stayora

Stayora is a full-stack accommodation listing application built with Node.js, Express, MongoDB, and EJS. It allows users to explore accommodation listings and contribute reviews to listings they have visited.

This project demonstrates practical full-stack development skills, including server-side rendering, database modeling, authentication and authorization, middleware, RESTful routing, form handling, validation, and MVC architecture.

## Key Features

- Browse accommodation listings
- View individual listing details
- Create, edit, and delete listings
- Submit and delete reviews
- User signup, login, and logout
- Session-based authentication with Passport.js
- Authorization for protected actions and listing owners
- Flash messages for application feedback
- Server-side validation with Joi
- MongoDB relationships between users, listings, and reviews
- Automatic cleanup of reviews associated with a deleted listing
- Responsive server-rendered interface using EJS and Bootstrap

## Full-Stack Implementation

### Frontend

- EJS templates and layouts for server-side rendering
- Bootstrap for responsive styling
- HTML forms with HTTP method override for PUT and DELETE requests
- Flash-message and navigation views

### Backend

- Node.js and Express application server
- RESTful routes for listings, reviews, and users
- Passport.js local authentication
- Express sessions and flash notifications
- Custom middleware for authentication, authorization, and request validation
- Centralized error handling

### Database

- MongoDB with Mongoose
- Schemas and models for users, listings, and reviews
- ObjectId references and populated relationships
- Mongoose hooks for related-record cleanup

## MVC Architecture

Stayora follows the **Model-View-Controller (MVC)** architectural pattern:

- **Models** (`models/`) define Mongoose schemas and database relationships for users, listings, and reviews.
- **Views** (`views/`) contain the EJS templates rendered by the application.
- **Controllers** (`controllers/`) separate application logic for listings, reviews, and users from presentation.
- **Routes** (`routes/`) map HTTP requests to the appropriate middleware and application handlers.
- Shared request logic is organized in `middleware.js`, `schema.js`, and `utils/`.

> MVC is an architectural pattern used in this Express application rather than an MVC framework built into Express itself.

## Technology Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- EJS / EJS Mate
- Passport.js
- express-session
- connect-flash
- Joi
- Bootstrap
- method-override

## Project Structure

```text
Stayora/
├── app.js
├── controllers/
├── models/
├── routes/
├── views/
├── public/
├── utils/
├── middleware.js
├── schema.js
└── package.json
```

## Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB running locally

### Installation

```bash
git clone https://github.com/prashantpaudel0200/Stayora.git
cd Stayora
npm install
```

Ensure MongoDB is running on the local default port. The application currently connects to:

```text
mongodb://127.0.0.1:27017/stayora
```

Start the application:

```bash
node app.js
```

Then open `http://localhost:8080`.

## Development Highlights

- Designed a modular Express application with route, middleware, model, controller, and view separation
- Implemented session-based authentication and protected route access
- Added ownership checks to help prevent unauthorized listing changes
- Modeled relational data using MongoDB references
- Used server-side validation and centralized error handling
- Built reusable layouts and partials for consistent server-rendered pages

## Possible Future Improvements

- Move database credentials and session secrets into environment variables
- Add role-based authorization
- Add image upload and cloud storage
- Add booking and availability management
- Add pagination, search, and filtering
- Add automated tests
- Add a dedicated start script and development script

## Author

Prashant Paudel

- GitHub: [@prashantpaudel0200](https://github.com/prashantpaudel0200)
