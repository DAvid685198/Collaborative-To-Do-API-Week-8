# Collaborative To-Do API

## 1. Project Overview

The Collaborative To-Do API is a full-stack task management application developed using Node.js, Express.js, MongoDB, and React.

The application allows users to register and log in securely using JSON Web Tokens (JWT). Authenticated users can create, retrieve, update, complete, and delete their tasks through a user-friendly React interface.

Each user can access and manage only their own tasks. The application follows RESTful API principles and uses MongoDB to store user and task information.

## 2. Technologies Used

### Backend
- **Node.js** – JavaScript runtime environment.
- **Express.js** – Backend web framework.
- **MongoDB** – NoSQL database.
- **Mongoose** – MongoDB object modeling tool.
- **JWT (jsonwebtoken)** – User authentication and authorization.
- **bcryptjs** – Password hashing and security.
- **dotenv** – Environment variable management.
- **CORS** – Enables communication between the frontend and backend.
- **Nodemon** – Automatically restarts the server during development.

### Frontend
- **React.js** – Frontend JavaScript library.
- **Vite** – Frontend development and build tool.
- **Axios** – HTTP client for communicating with the backend.
- **React Router DOM** – Frontend navigation and protected routes.
- **CSS** – Application styling and responsive design.

### Testing
- **Postman** – API endpoint testing.

## 3. Project Features

### User Authentication
- Register a new user account.
- Log in using email and password.
- Securely hash user passwords using bcryptjs.
- Generate and verify JWT authentication tokens.
- Protect dashboard and task API routes.
- Log out securely.

### Task Management
- Create new tasks.
- Retrieve all tasks belonging to the logged-in user.
- Retrieve a specific task by ID.
- Update existing tasks.
- Partially update tasks.
- Mark tasks as completed or pending.
- Delete tasks.
- Add task descriptions and due dates.

### User Interface
- Responsive React dashboard.
- Task creation and editing forms.
- Loading skeletons while retrieving tasks.
- Success and error notifications.
- Protected dashboard access.

### Security and Validation
- Validate required user information.
- Enforce minimum password length.
- Prevent duplicate email registration.
- Authenticate protected API requests using JWT.
- Restrict users to accessing their own tasks.
- Handle invalid requests and server errors.

## 4. Project Structure

The project is organized into separate backend and frontend directories.

```text
collaborative-todo-api/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env
│   ├── package.json
│   └── index.html
│
├── Collaborative To-Do API.postman_collection.json
└── README.md
```

## 5. Installation and Setup

### Step 1: Open the project

Clone or download the project and open its main folder in Visual Studio Code.

### Step 2: Install backend dependencies

Open a terminal and navigate to the backend directory:

```bash
cd backend
npm install
```

### Step 3: Configure backend environment variables

Create a `.env` file inside the `backend` directory and add:

```env
PORT=5002
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret_key
```

Replace the placeholder values with your MongoDB connection string and a securely generated JWT secret.

**Important:** Do not upload the actual `.env` file or secret values to GitHub.

### Step 4: Start the backend server

From the `backend` directory, run:

```bash
npm run dev
```

The backend API will run at:

`http://localhost:5002`

### Step 5: Install frontend dependencies

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
```

### Step 6: Configure frontend environment variables

Create a `.env` file inside the `frontend` directory and add:

```env
VITE_API_URL=http://localhost:5002/api
```

### Step 7: Start the frontend application

From the `frontend` directory, run:

```bash
npm run dev
```

The frontend application will be available at:

`http://localhost:5173`

**Note:** Keep both backend and frontend development servers running while using the application.

## 6. API Base URLs

**Backend:**

`http://localhost:5002`

**Authentication API:**

`http://localhost:5002/api/auth`

**Task API:**

`http://localhost:5002/api/tasks`

**Frontend:**

`http://localhost:5173`

## 7. API Endpoints

### Authentication Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in an existing user |

### Task Endpoints

All task endpoints require a valid JWT access token in the Authorization header.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Retrieve the user's tasks |
| GET | `/api/tasks/:id` | Retrieve a specific task |
| PUT | `/api/tasks/:id` | Update a task |
| PATCH | `/api/tasks/:id` | Partially update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks?completed=true` | Retrieve completed tasks |
| GET | `/api/tasks?completed=false` | Retrieve incomplete tasks |

## 8. Authentication and Authorization

The application uses JSON Web Tokens (JWT) to authenticate users.

After successful registration or login, the backend generates a JWT and returns it to the frontend.

The frontend uses the token in the Authorization header when making protected API requests.

Example:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

The backend authentication middleware verifies the token before allowing access to protected task routes.

Each task is associated with its owner's user ID. This ensures that users can only retrieve, update, or delete their own tasks.

## 9. Task Data Format

Example JSON request for creating a task:

```json
{
  "title": "Complete Assignment",
  "description": "Develop a full-stack To-Do application",
  "isCompleted": false,
  "dueDate": "2026-12-25"
}
```

## 10. API Testing

The backend API was tested using Postman, and the frontend application was tested through the browser.

Testing covered:

- User registration and login.
- Duplicate email registration.
- Incorrect password authentication.
- Creating, retrieving, updating, and deleting tasks.
- Marking tasks as completed or pending.
- Retrieving tasks by ID.
- Unauthorized API access.
- Invalid JWT authentication.
- User-specific task access.
- Task completion status updates.

The Postman collection is included in the project folder.

## 11. Error Handling

The application handles errors using backend middleware and frontend notifications.

Examples include:

- Missing or invalid user information.
- Duplicate email registration.
- Incorrect login credentials.
- Missing or invalid JWT tokens.
- Unauthorized task access.
- Invalid MongoDB document IDs.
- Tasks that cannot be found.
- Unknown API routes.
- Unexpected server errors.

The frontend displays descriptive notifications to inform users about successful operations and errors.

## 12. Conclusion

The Collaborative To-Do API demonstrates the development of a full-stack task management application using modern web technologies.

The project combines RESTful API development, MongoDB database integration, JWT-based authentication, password security, protected routes, and React-based user interface development.

It provides users with a secure and interactive platform to manage their personal tasks while demonstrating important concepts in full-stack web development.