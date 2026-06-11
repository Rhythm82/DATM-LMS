<<<<<<< HEAD
# DatmLib LMS

DatmLib LMS is a full-stack Library Management System with a React + Vite frontend and a Java Spring Boot REST API backend. It supports student registration, student login, JWT authentication, protected dashboard routing, dark/light mode, and polished placeholders for book search, requests, issued books, due dates, and fines.

## Tech Stack

Frontend:
- React + Vite
- Tailwind CSS
- React Router DOM
- Axios
- Framer Motion
- React Icons

Backend:
- Java Spring Boot
- Spring Web
- Spring Security
- Spring Data MongoDB
- JWT Authentication
- Lombok
- BCrypt Password Encoder
- Maven

Database:
- MongoDB Atlas

## Project Structure

```text
library-management-system/
  frontend/
  backend/
```

## MongoDB Atlas Setup

Create a MongoDB Atlas cluster and get the Atlas connection URI. Do not place the URI directly in Java files.

The backend reads these environment variables:

```env
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/<database>?retryWrites=true&w=majority
MONGODB_DATABASE=DatmLib_lms
```

[backend/src/main/resources/application.properties](backend/src/main/resources/application.properties) uses those values:

```properties
spring.data.mongodb.uri=${MONGODB_URI}
spring.data.mongodb.database=${MONGODB_DATABASE:DatmLib_lms}
spring.data.mongodb.auto-index-creation=true
jwt.secret=change_this_secret_key_make_it_long
jwt.expiration=86400000
```

MongoDB collections used by the backend:

- `users`
- `books`
- `book_requests`
- `issued_books`
- `book_returns`
- `categories`
- `departments`

Document references are stored as string ids such as `studentId`, `bookId`, `categoryId`, and `departmentId`.

## Frontend Setup

The frontend API URL is configured in [frontend/.env](frontend/.env):

```env
VITE_API_URL=http://localhost:8080/api
```

Run:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`.

## Backend Setup

Run on Windows:

```powershell
cd backend
$env:MONGODB_URI="mongodb+srv://<user>:<password>@<cluster>/DatmLib_lms?retryWrites=true&w=majority"
$env:MONGODB_DATABASE="DatmLib_lms"
.\mvnw.cmd spring-boot:run
```

Run on macOS/Linux:

```bash
cd backend
export MONGODB_URI="mongodb+srv://<user>:<password>@<cluster>/DatmLib_lms?retryWrites=true&w=majority"
export MONGODB_DATABASE="DatmLib_lms"
./mvnw spring-boot:run
```

If Maven wrapper files are not present, run with installed Maven:

```bash
cd backend
export MONGODB_URI="mongodb+srv://<user>:<password>@<cluster>/DatmLib_lms?retryWrites=true&w=majority"
export MONGODB_DATABASE="DatmLib_lms"
mvn spring-boot:run
```

The backend runs at `http://localhost:8080`.

## API Endpoints

Register student:

```http
POST /api/auth/student/register
```

Request:

```json
{
  "name": "Rhythm Das",
  "rollNumber": "12",
  "email": "test@gmail.com",
  "password": "123456"
}
```

Response:

```json
{
  "message": "Student registered successfully"
}
```

Login student:

```http
POST /api/auth/student/login
```

Request:

```json
{
  "email": "test@gmail.com",
  "password": "123456"
}
```

Response:

```json
{
  "token": "jwt-token-here",
  "role": "STUDENT",
  "name": "Rhythm Das",
  "email": "test@gmail.com"
}
```

Unauthenticated routes:
- `/api/auth/**`

Protected routes:
- All other backend routes require a valid `Authorization: Bearer <token>` header.

## How To Run

1. Create a MongoDB Atlas cluster and database named `DatmLib_lms`.
2. Set `MONGODB_URI` and `MONGODB_DATABASE` in your terminal.
3. Start the backend with `.\mvnw.cmd spring-boot:run`.
4. Start the frontend with `npm run dev`.
5. Open `http://localhost:5173`
=======
# DATM-LMS
>>>>>>> 960aa381553fc42f8e5e5aaafc604ea3cdeffeec
