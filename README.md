
# Express Redis Sessions

A simple authentication API built with Express.js and Redis. The project demonstrates how to create, store, and verify user sessions using Redis and HTTP-only cookies.

## Features

- User login
- Redis-backed session storage
- HTTP-only cookies
- Session verification
- Session expiration (TTL)
- REST API built with Express.js

## Tech Stack

- Node.js
- Express.js
- Redis
- UUID
- Cookie Parser

## Installation

```bash
git clone https://github.com/your-username/express-redis-sessions.git
cd express-redis-sessions
npm install
```

## Running the Project

Start Redis locally, then run:

```bash
npm start
```

The server will run on:

```
http://localhost:3000
```

## API Endpoints

### POST /login

Logs in a user and creates a Redis session.

Example request:

```json
{
  "email": "bleh6767@gmail.com",
  "password": "676767"
}
```

### GET /verify

Verifies the user's session using the session cookie.

## Future Improvements

- Logout endpoint
- User registration
- Password hashing with bcrypt
- JWT authentication
- Connect to a database instead of a hardcoded user
- Multi-application SSO support
