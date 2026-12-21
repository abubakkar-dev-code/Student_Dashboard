# Student Dashboard

A simple fullstack student management dashboard built with React, Express, and MongoDB. You can view school-wide stats on the overview page, browse and filter enrolled students, and add new student records with form validation.

## What it does

- **Overview page (`/`)** — shows total enrolled students, active grade count, average marks, a breakdown of students by grade, and the 4 most recently added records.
- **Students page (`/students`)** — lists all students from MongoDB with search (by name, roll number, or class) and a grade filter dropdown.
- **Add student form** — creates a new student via the API with Zod validation and inline field error messages. Newly added students show up in the list right away.
- **Loading and error states** — handled through a shared `useFetch` hook so pages show a loading state while fetching, inline API errors if something fails, and a retry button.

## Tech stack

**Frontend**

- React 19 + Vite
- Tailwind CSS v4
- React Router DOM
- Axios
- Zod (v4)

**Backend**

- Node.js + Express 5
- MongoDB + Mongoose
- CORS & dotenv
- Nodemon for local dev

## Project structure

```text
Student_dashboard(Fullstack)/
├── backend/
│   └── src/
│       ├── config/          # env loader and MongoDB connection
│       ├── controllerws/    # student route handlers
│       ├── models/          # Mongoose Student schema
│       ├── routes/          # /student endpoints
│       ├── app.js           # Express app + CORS setup
│       └── server.js        # DB connect + server startup
└── frontend/
    └── src/
        ├── components/      # Navbar, Sidebar, AddStudentForm
        ├── config/          # Axios instance (baseURL: localhost:4000)
        ├── hooks/           # useFetch hook
        ├── layouts/         # MainLayout
        ├── pages/           # DashBoard, EnrolledStudents
        ├── routes/          # AppRoutes
        ├── services/        # API service functions
        └── utils/           # avatar initials, badge & grade color helpers
```

## API routes

| Method | Endpoint   | Description                 |
| ------ | ---------- | --------------------------- |
| GET    | `/student` | Get all student records     |
| POST   | `/student` | Create a new student record |

Request body for `POST /student`:

```json
{
  "name": "Abubakkar",
  "rollNo": "STU001",
  "age": 21,
  "className": "12th",
  "marks": 95
}
```

## Running locally

You'll need Node.js and a MongoDB database (local or Atlas).

### 1. Start the backend

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:

```env
PORT=4000
MONGO_DB_URL=your_mongodb_connection_string
```

Then run the dev server:

```bash
npm run dev
```

The API runs on `http://localhost:4000` (the frontend expects port `4000`).

### 2. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

### Other frontend scripts

```bash
npm run build   # production build
npm run lint    # run ESLint
npm run preview # preview the production build
```

## Things to add next

- Edit and delete student records
- Backend validation to match the frontend Zod schema
- Pagination / sorting for larger student lists
- Authentication so only admins can modify records
