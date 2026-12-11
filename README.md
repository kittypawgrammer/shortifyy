# URL Shortener

A full-stack URL Shortener application built using **React, TypeScript, Node.js, Express.js, and PostgreSQL**.

The application allows users to convert long URLs into short, shareable URLs. When someone visits a shortened URL, the backend redirects them to the original destination.

## 1. Tech Stack

### Frontend
- React.js
- TypeScript
- Vite
- Axios (API communication)
- CSS (UI styling)

### Backend
- Node.js
- Express.js
- TypeScript
- PostgreSQL
- pg (node-postgres)
- dotenv (environment configuration)
- Zod (request validation)

### Development Tools
- Git & GitHub – Version control
- Postman – API testing
- Nodemon / tsx – Backend development
- VS Code – Code editor

## 2. Project Architecture

The project follows a separated frontend and backend architecture.

```text
url-shortener/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── tsconfig.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.ts
│   │   │
│   │   ├── routers/
│   │   │   └── url.routes.ts
│   │   │
│   │   ├── controllers/
│   │   │   └── url.controller.ts
│   │   │
│   │   ├── services/
│   │   │   └── url.service.ts
│   │   │
│   │   ├── constants/
│   │   ├── database/
│   │   ├── middlewares/
│   │   ├── utils/
│   │   ├── validators/
│   │   └── server.ts
│   │
│   ├── tests/
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
│
├── .gitignore
└── README.md
```

Frontend and backend maintain separate `package.json` files and run independently. They communicate through REST APIs.

## 3. Core Features

### Phase 1 – URL Shortening
- Accept a long URL from the user.
- Validate the submitted URL.
- Generate a unique short code.
- Store the original URL and short code in PostgreSQL.
- Return the generated short URL.

### Phase 2 – URL Redirection
- Accept requests containing a short code.
- Find the corresponding original URL.
- Redirect users to the original destination.
- Handle invalid and expired URLs.

### Phase 3 – URL Management
- View shortened URLs.
- Delete shortened URLs.
- Support custom short codes.
- Configure URL expiration.

### Phase 4 – Analytics
- Track the number of URL clicks.
- Store click timestamps.
- Display URL usage statistics.
- Build an analytics dashboard.

### Phase 5 – Advanced Features
- User authentication and authorization.
- Redis caching for frequently accessed URLs.
- API rate limiting.
- Database indexing and query optimization.
- Handle concurrent requests and short-code collisions.

## 4. Database Design

Initial database table: `urls`

| Column | Data Type | Description |
|---|---|---|
| id | UUID | Primary key |
| original_url | TEXT | Original URL |
| short_code | VARCHAR(10) | Unique short identifier |
| created_at | TIMESTAMP | Creation timestamp |
| expires_at | TIMESTAMP | Optional expiration |
| click_count | INTEGER | Number of clicks |

Additional tables can be introduced for users and click analytics as the project evolves.

## 5. API Endpoints

Implemented so far: `POST /api/urls`, `GET /:shortCode` and `GET /api/urls/:shortCode`. The rest are planned.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/urls` | Create a shortened URL |
| GET | `/:shortCode` | Redirect to original URL |
| GET | `/api/urls` | Retrieve all URLs |
| GET | `/api/urls/:shortCode` | Get URL details |
| GET | `/api/urls/:shortCode/analytics` | Get click analytics |
| PATCH | `/api/urls/:shortCode` | Update URL settings |
| DELETE | `/api/urls/:shortCode` | Delete a shortened URL |

## Getting Started (Local Setup)

Requires Node.js, PostgreSQL and (optionally) Redis.

```bash
# Backend (copy .env.example to .env and fill it in first)
cd backend
npm install
npm run dev
npm test

# Frontend (copy .env.example to .env first)
cd frontend
npm install
npm run dev
```

## 6. Development Roadmap

1. Project initialization and TypeScript configuration.
2. Express server setup.
3. PostgreSQL database configuration using connection pooling.
4. Database schema creation.
5. URL validation and short-code generation.
6. URL shortening API.
7. URL redirection API.
8. API testing using Postman.
9. React frontend development.
10. Frontend and backend integration.
11. Authentication and URL management.
12. Analytics and Redis caching.
13. Testing, optimization, and deployment.

## 7. Important Concepts to Learn

This project will provide practical experience with:

- REST API architecture.
- TypeScript interfaces and types.
- Express middleware and error handling.
- PostgreSQL queries and connection pooling.
- Database indexing and unique constraints.
- Hashing, encoding, and collision handling.
- HTTP redirects (301 vs 302).
- Redis caching and TTL.
- Authentication and authorization.
- Rate limiting and API security.
- Backend scalability and system design.

## 8. Development Strategy

Development will follow a backend-first approach.

- Complete backend setup and database integration.
- Implement and test all core APIs independently.
- Build the React frontend.
- Integrate frontend with backend.
- Introduce advanced features incrementally.

**Goal:** Build a production-oriented URL Shortener that demonstrates practical backend engineering, database management, API design, and system design concepts.