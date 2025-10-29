# poc-backend

#Overview

BookVerse is a social book review backend that allows users to:

Sign up and log in securely (JWT authentication)

Add and list books

Write and rate reviews

Upvote/downvote reviews

Retrieve aggregated book ratings and review stats

This project is built with TypeScript, Express.js, and MongoDB (Mongoose), following clean architecture, modular structure, and full validation using Zod.

#Tech Stack

Backend Framework: Express.js (TypeScript)

Database: MongoDB with Mongoose ODM

Validation: Zod

Authentication: JWT + bcrypt password hashing

Documentation: Swagger (OpenAPI 3.0)

Testing: Jest + Supertest

Security: Helmet, CORS, Express Rate Limit

Containerization: Docker + Docker Compose

#Features

Authentication

POST /api/auth/signup – register a user

POST /api/auth/login – authenticate and get a JWT token

#Books Management

POST /api/books – add a new book (authenticated)

GET /api/books – list paginated books with average rating & review count

GET /api/books/:id – get book details with reviews, ratings, and votes

#Reviews System

POST /api/reviews – submit a review for a book (once per user)

PATCH /api/reviews/:id/vote – upvote or downvote a review (once per user)

#Aggregation

Aggregate average rating, total reviews, and vote counts per book

Sort and filter by genre, rating, or year

#Environment Configuration

PORT=4000
MONGODB_URI=mongodb://localhost:27017/bookverse
JWT_SECRET=supersecret_change_me
JWT_EXPIRES_IN=1d
NODE_ENV=development

#Install Dependencies

npm install
npm run dev
npm run build
npm start
npm test

#Docker Setup

docker-compose up --build

#Example cURL Commands

curl -X POST http://localhost:4000/api/auth/signup \
  -H 'Content-Type: application/json' \
  -d '{
  "username": "booklover21",
  "email": "booklover@example.com",
  "password": "CleanCode#123"
}'

curl -X POST http://localhost:4000/api/auth/login \
  -H 'Content-Type: application/json' \
  -d '{
  "email": "booklover@example.com",
  "password": "CleanCode#123"
}'

curl -X POST http://localhost:4000/api/books \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{
  "title": "The Pragmatic Programmer",
  "author": "Andrew Hunt",
  "genre": "Programming",
  "year": 1999
}'

curl -X POST http://localhost:4000/api/reviews \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"bookId": "BOOK_ID_HERE", "rating": 5, "comment": "Excellent insights!"}'

  curl -X PATCH http://localhost:4000/api/reviews/REVIEW_ID/vote \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"vote": "up"}'
