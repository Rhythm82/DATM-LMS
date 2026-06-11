# DatmLib LMS Notes

This note explains what is currently implemented in the project, the tech stack, the backend/frontend flow, MongoDB setup, and commands to run the app.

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
- JWT authentication
- BCrypt password hashing
- Maven

Database:
- MongoDB Atlas

## Project Structure

```text
LMS/
  backend/
    src/main/java/com/datmlib/lms/
      config/
      controller/
      dto/
      entity/
      repository/
      security/
      service/
    src/main/resources/application.properties
    pom.xml
  frontend/
    src/
      api/
      components/
      pages/
      routes/
      utils/
```

## What Is Implemented

Current working features:
- Student signup
- Student login
- JWT token generation
- JWT token storage in browser localStorage
- Protected student dashboard route
- Logout
- MongoDB Atlas connection
- MongoDB document models and repositories
- CORS configured for frontend at `http://localhost:5173`

Current placeholder features:
- Book search UI
- Requested books UI
- Issued books UI
- Due date and fine UI
- Librarian login/signup UI message

Not fully implemented yet:
- Real book CRUD APIs
- Real student/admin CRUD APIs
- Real borrow request APIs
- Real issued book APIs
- Real return/fine APIs
- Librarian authentication
- Admin authentication

## MongoDB Collections

The backend is prepared to use these collections:

```text
users
books
book_requests
issued_books
book_returns
categories
departments
```

Important MongoDB difference:
- There are no auto-increment integer ids.
- MongoDB creates ObjectId values.
- In Java models, ids are stored as `String`.
- References are stored manually as strings, for example:

```text
studentId
bookId
categoryId
departmentId
requestId
issuedBookId
```

## Backend Configuration

Backend config file:

```text
backend/src/main/resources/application.properties
```

Current MongoDB config:

```properties
spring.data.mongodb.uri=${MONGODB_URI}
spring.data.mongodb.database=${MONGODB_DATABASE:DatmLib_lms}
spring.data.mongodb.auto-index-creation=true

jwt.secret=change_this_secret_key_make_it_long
jwt.expiration=86400000
```

The MongoDB connection string should not be hardcoded in Java files. It should come from environment variables or `backend/.env`.

Example `backend/.env`:

```env
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/datm_lms?retryWrites=true&w=majority&appName=Cluster0
MONGODB_DATABASE=datm_lms
```

If using the non-SRV Atlas string, it can look like this:

```env
MONGODB_URI=mongodb://<user>:<password>@ac-xxx-shard-00-00.xxxxx.mongodb.net:27017,ac-xxx-shard-00-01.xxxxx.mongodb.net:27017,ac-xxx-shard-00-02.xxxxx.mongodb.net:27017/?ssl=true&replicaSet=<replica-set>&authSource=admin&appName=Cluster0
MONGODB_DATABASE=datm_lms
```

## How To Run Backend

PowerShell command from project root:

```powershell
cd D:\projects\LMS\backend

Get-Content .env | ForEach-Object {
  if ($_ -match '^\s*([^#][^=]+)=(.*)$') {
    Set-Item -Path "Env:$($matches[1].Trim())" -Value $matches[2].Trim()
  }
}

.\mvnw.cmd spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

## How To Run Frontend

PowerShell command from project root:

```powershell
cd D:\projects\LMS\frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

Frontend API base URL:

```env
VITE_API_URL=http://localhost:8080/api
```

## Auth Flow

Signup flow:

```text
SignupPage.jsx
  -> registerStudent()
  -> POST /api/auth/student/register
  -> AuthController.registerStudent()
  -> AuthService.registerStudent()
  -> UserRepository.save()
  -> MongoDB users collection
```

Login flow:

```text
LoginPage.jsx
  -> loginStudent()
  -> POST /api/auth/student/login
  -> AuthController.loginStudent()
  -> AuthService.loginStudent()
  -> validate email/password
  -> JwtService.generateToken()
  -> frontend stores token and user in localStorage
  -> redirect to /dashboard/student
```

Protected route flow:

```text
ProtectedRoute.jsx
  -> checks localStorage token
  -> if token exists, show dashboard
  -> if token missing, redirect to /login
```

Backend JWT flow:

```text
JwtAuthenticationFilter
  -> reads Authorization: Bearer <token>
  -> extracts email from JWT
  -> loads user by email from MongoDB
  -> validates token
  -> sets Spring Security authentication
```

## API Examples

Register student:

```http
POST http://localhost:8080/api/auth/student/register
Content-Type: application/json
```

Body:

```json
{
  "name": "Rhythm Das",
  "rollNumber": "12",
  "email": "test@gmail.com",
  "password": "123456"
}
```

Success response:

```json
{
  "message": "Student registered successfully"
}
```

Login student:

```http
POST http://localhost:8080/api/auth/student/login
Content-Type: application/json
```

Body:

```json
{
  "email": "test@gmail.com",
  "password": "123456"
}
```

Success response:

```json
{
  "token": "jwt-token-here",
  "role": "STUDENT",
  "name": "Rhythm Das",
  "email": "test@gmail.com"
}
```

Protected API request example:

```http
GET http://localhost:8080/api/some-protected-route
Authorization: Bearer <jwt-token>
```

## Important Files

Backend:
- `backend/pom.xml`
- `backend/src/main/resources/application.properties`
- `backend/src/main/java/com/datmlib/lms/controller/AuthController.java`
- `backend/src/main/java/com/datmlib/lms/service/AuthService.java`
- `backend/src/main/java/com/datmlib/lms/security/JwtService.java`
- `backend/src/main/java/com/datmlib/lms/security/JwtAuthenticationFilter.java`
- `backend/src/main/java/com/datmlib/lms/entity/User.java`
- `backend/src/main/java/com/datmlib/lms/repository/UserRepository.java`

Frontend:
- `frontend/src/api/api.js`
- `frontend/src/pages/SignupPage.jsx`
- `frontend/src/pages/LoginPage.jsx`
- `frontend/src/routes/ProtectedRoute.jsx`
- `frontend/src/pages/StudentDashboard.jsx`
- `frontend/src/utils/auth.js`

## Common Errors

Invalid MongoDB SRV host:

```text
An SRV host name '0cluster' was provided that does not contain at least three parts.
```

Fix:
- Do not use `@0cluster`.
- Use the full Atlas hostname, for example:

```text
cluster0.xxxxx.mongodb.net
```

MongoDB connection refused or timeout:
- Check Atlas Network Access.
- Add your current IP address.
- Check database username and password.
- Make sure the URI has the correct cluster host.

Duplicate email or roll number:
- `email` and `rollNumber` are unique in the `users` collection.
- Try a different email or roll number.

## Useful Commands

Compile backend:

```powershell
cd D:\projects\LMS\backend
.\mvnw.cmd clean compile
```

Run backend:

```powershell
cd D:\projects\LMS\backend
.\mvnw.cmd spring-boot:run
```

Install frontend packages:

```powershell
cd D:\projects\LMS\frontend
npm install
```

Run frontend:

```powershell
cd D:\projects\LMS\frontend
npm run dev
```

## Security Note

Do not share real MongoDB usernames, passwords, or connection strings publicly. If a password was shared by mistake, change it in MongoDB Atlas and update `backend/.env`.
