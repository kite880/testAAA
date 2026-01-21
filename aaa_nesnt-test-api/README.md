# NestJS Users API

REST API for managing users with JWT authentication.

## Requirements

- Node.js v22+
- Docker (for MongoDB)

## Installation

```bash
npm install
```

## Running the app

### 1. Start MongoDB

```bash
docker-compose up -d
```

### 2. Start the server

```bash
npm run start:dev
```

On first run, the application will seed 2 million random users. This may take a few minutes.

## API Endpoints

### Authentication

**POST /api/v1/auth/login**

Get JWT token with hardcoded credentials:
```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "password123"}'
```

### Users (requires JWT token)

**GET /api/v1/get-users**

Get paginated users with optional filters:
```bash
curl "http://localhost:3000/api/v1/get-users?page=1&limit=10" \
  -H "Authorization: Bearer <TOKEN>"

# With filters
curl "http://localhost:3000/api/v1/get-users?name=John&email=gmail" \
  -H "Authorization: Bearer <TOKEN>"
```

**GET /api/v1/get-user/:id**

Get user by ID:
```bash
curl http://localhost:3000/api/v1/get-user/<USER_ID> \
  -H "Authorization: Bearer <TOKEN>"
```

**POST /api/v1/add-user**

Create new user:
```bash
curl -X POST http://localhost:3000/api/v1/add-user \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{"name": "Test User", "email": "test@example.com", "phone": "+380501234567"}'
```

## Environment Variables

Copy `.env.example` to `.env` and configure:

- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `JWT_EXPIRES_IN` - Token expiration time
