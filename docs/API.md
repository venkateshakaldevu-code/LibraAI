# LibraAI API Documentation
Version: 1.0.0 | Base URL: `http://localhost:5000/api/v1`

## Authentication
All protected endpoints require:
```
Authorization: Bearer <JWT_TOKEN>
```

JWT tokens expire in 15 minutes. Use the `/auth/refresh` endpoint to obtain a new token using your refresh token (valid 7 days).

---

## 1. Authentication API

### POST `/auth/register`
Register a new user account.
```json
Request Body:
{
  "name": "Alex Johnson",
  "email": "alex@university.edu",
  "password": "securePassword123",
  "role": "student",
  "department": "Computer Science",
  "institution": "State University"
}

Response 201:
{
  "success": true,
  "data": {
    "user": { "id": "uuid", "name": "Alex Johnson", "email": "...", "role": "student" },
    "token": "eyJhbGciOi...",
    "refreshToken": "eyJhbGciOi..."
  }
}
```
**Roles:** `student | faculty | researcher | librarian | general_reader`

---

### POST `/auth/login`
Authenticate and receive tokens.
```json
Request: { "email": "alex@university.edu", "password": "password" }
Response 200: { "success": true, "data": { "user": {...}, "token": "...", "refreshToken": "..." } }
```

### GET `/auth/me` 🔒
Return the authenticated user's profile.

### POST `/auth/refresh`
```json
Request: { "refreshToken": "eyJhbGciOi..." }
Response: { "success": true, "data": { "token": "...", "refreshToken": "..." } }
```

### POST `/auth/forgot-password`
```json
Request: { "email": "alex@university.edu" }
Response: { "success": true, "message": "Reset link sent if email exists." }
```

### POST `/auth/reset-password`
```json
Request: { "token": "uuid-reset-token", "password": "newSecurePass" }
```

---

## 2. Books API

### GET `/books`
List all books with pagination.
```
Query params:
  page       (default: 1)
  limit      (default: 20, max: 100)
  category   (string)
  sortBy     (relevance | rating | newest | title)
```

### GET `/books/search`
Search books with filters.
```
Query params:
  q            (search query)
  category     (string)
  availability (available | borrowed | reserved | out_of_stock)
  difficulty   (beginner | intermediate | advanced)
  minRating    (0.0 – 5.0)
  page, limit
```

### POST `/books/nlp-search`
Natural language search powered by AI intent detection.
```json
Request:  { "query": "Recommend Java books for beginners" }
Response: { "success": true, "data": { "books": [...], "intent": "beginner", "query": "..." } }
```

### GET `/books/trending`        — Returns trending books
### GET `/books/new-arrivals`    — Returns recently added books
### GET `/books/featured`        — Returns featured/highlighted books

### GET `/books/:id`
```json
Response: { "success": true, "data": { "id": "...", "title": "Clean Code", "author": "...", ...} }
```

### GET `/books/:id/similar`     — Returns books in the same category
### GET `/books/:id/summary`     — Returns AI-generated book summary

### POST `/books` 🔒 `[admin, librarian]`
Add a new book to the library.
```json
{
  "title": "New Book", "author": "Author Name", "isbn": "978-0000000000",
  "category": "Programming", "description": "...", "totalCopies": 5,
  "shelfLocation": "A-201", "pages": 300, "publishedYear": 2024,
  "tags": ["programming", "javascript"], "difficulty": "intermediate"
}
```

### PUT `/books/:id` 🔒 `[admin, librarian]` — Update book fields
### DELETE `/books/:id` 🔒 `[admin]` — Delete a book

---

## 3. Reservations API 🔒

### GET `/reservations/my`
Get authenticated user's reservation history.

### POST `/reservations`
Reserve a book. Automatically deducts from available copies.
```json
Request:  { "bookId": "uuid" }
Response: { "success": true, "data": { "id": "...", "status": "active", "dueDate": "..." } }
```
**Business rules:**
- Only one active reservation per user per book
- Auto-sets due date to 14 days from reservation

### DELETE `/reservations/:id`
Cancel a pending or active reservation. Returns copy to available pool.

### POST `/reservations/waitlist/:bookId`
Join the waitlist for an unavailable book.
```json
Response: { "success": true, "data": { "position": 3 } }
```

### GET `/reservations` 🔒 `[admin, librarian]`
List all reservations with pagination.

---

## 4. Reviews API

### GET `/reviews/book/:bookId`
List all reviews for a specific book.

### POST `/reviews` 🔒
Submit a book review.
```json
Request: { "bookId": "uuid", "rating": 5, "content": "Excellent book!" }
```
- Rating: 1–5 integers only
- Content: 10–1000 characters
- One review per user per book

### PUT `/reviews/:id` 🔒     — Update your own review
### DELETE `/reviews/:id` 🔒  — Delete review (own or admin)
### POST `/reviews/:id/like` 🔒 — Like a helpful review

---

## 5. Recommendations API

### GET `/recommendations/personalized` 🔒(optional)
AI-personalized recommendations based on user profile.

### GET `/recommendations/mood/:mood`
```
mood: happy | motivated | curious | stressed | relaxed | sad | excited | adventurous
```

### GET `/recommendations/subject/:subject`
Get recommendations for a specific academic subject.

### POST `/recommendations/syllabus`
Upload a syllabus PDF to extract subjects and get book recommendations.
```
Content-Type: multipart/form-data
Body: { "syllabus": <PDF file> }
```
```json
Response: {
  "success": true,
  "data": {
    "subjects": ["Data Structures", "Algorithms"],
    "books": [{ "book": {...}, "reason": "Required textbook", "confidence": 0.95 }]
  }
}
```

---

## 6. Notifications API 🔒

### GET `/notifications`         — Get user's notifications (latest 50)
### PUT `/notifications/:id/read` — Mark a notification as read
### PUT `/notifications/read-all` — Mark all as read
### DELETE `/notifications/:id`  — Delete a notification

---

## 7. Users API 🔒

### GET `/users` 🔒 `[admin]`          — List all users (paginated)
### GET `/users/:id` 🔒                — Get user profile
### PUT `/users/profile` 🔒            — Update own profile
### POST `/users/avatar` 🔒            — Upload avatar image
### PUT `/users/:id/role` 🔒 `[admin]` — Update user role
### DELETE `/users/:id` 🔒 `[admin]`   — Delete user

---

## 8. Analytics API 🔒

### GET `/analytics/admin` 🔒 `[admin]`
Returns: totalBooks, totalUsers, totalReservations, popularCategories, borrowTrends, userGrowth, topBooks

### GET `/analytics/librarian` 🔒 `[admin, librarian]`
Returns: totalBorrowed, overdueCount, pendingApprovals, popularBooks

---

## 9. Study Plans API 🔒

### POST `/study-plans/generate`
```json
Request: { "bookIds": ["uuid1", "uuid2"], "startDate": "2024-11-01", "endDate": "2024-12-31" }
Response: { "success": true, "data": { "id": "...", "schedule": [...], "totalDays": 61 } }
```

### GET `/study-plans/my` — Get authenticated user's study plans

---

## Error Responses

All errors follow this format:
```json
{
  "success": false,
  "message": "Human-readable error description",
  "errors": [{ "field": "email", "message": "Invalid email" }]  // validation errors only
}
```

| Status | Meaning |
|--------|---------|
| 400    | Bad Request — invalid payload |
| 401    | Unauthorized — missing or expired token |
| 403    | Forbidden — insufficient permissions |
| 404    | Not Found |
| 409    | Conflict — duplicate entry |
| 422    | Unprocessable Entity — validation errors |
| 429    | Too Many Requests — rate limit exceeded |
| 500    | Internal Server Error |

---

## Rate Limits
- Global: 100 requests / 15 minutes per IP
- Auth endpoints: 10 requests / 15 minutes per IP
