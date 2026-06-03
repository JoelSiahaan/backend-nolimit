# Backend Nolimit Blog API

Simple REST API for managing blog posts with JWT authentication, built with Express, Prisma, and MySQL.

## Features

- User registration and login with JWT
- Create, read, update, and delete blog posts

## Tech Stack

- Node.js
- Express.js
- Prisma ORM
- MySQL
- JWT for authentication
- bcryptjs for password hashing

## Requirements

- Node.js 18+
- MySQL database

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the project root:

```env
DATABASE_URL="mysql://user:password@localhost:3306/backend_nolimit"
JWT_SECRET="Py8Z8Fmmu6fa/s7mnzsWVASO0la7xxqHYp6sOH/rvYw="
JWT_EXPIRES_IN="7d"
NODE_ENV="development"
```

3. Generate Prisma Client:

```bash
npx prisma generate
```

4. Run database migration or push schema if needed:

```bash
npx prisma migrate dev
```

5. Seed the database:

```bash
npm run seed
```

6. Start the server:

```bash
npm run dev
```

The API runs on `http://localhost:8080`.

## Seed Data

Seeder creates 2 users and 6 posts.

### Users

- `john@example.com` / `password123`
- `jane@example.com` / `password123`

### Posts

- 3 posts for John
- 3 posts for Jane

## API Endpoints

### Auth

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| POST | `/auth/register` | No | Register a new user |
| POST | `/auth/login` | No | Login with email and password |
| POST | `/auth/logout` | No | Clear JWT cookie |

### Posts

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| GET | `/posts` | No | Get all posts |
| GET | `/posts/:id` | No | Get a post by ID |
| POST | `/posts` | Yes | Create a new post |
| PUT | `/posts/:id` | Yes | Update a post if you are the author |
| DELETE | `/posts/:id` | Yes | Delete a post if you are the author |

## Request Examples

### Register

```json
{
	"name": "John Doe",
	"email": "john@example.com",
	"password": "password123"
}
```

### Login

```json
{
	"email": "john@example.com",
	"password": "password123"
}
```

### Create Post

Use the JWT token in the `Authorization` header:

```http
Authorization: Bearer <token>
```

```json
{
	"content": "Hello this is my first post"
}
```

## Notes

- Posts are owned by `authorId`, which matches the authenticated user's `id`.
- Update and delete operations are restricted to the post author.
