# Task Manager (MERN + JWT + RBAC)

A small full-stack app: React (Vite) frontend, Node + Express backend, MongoDB database.
Features JWT authentication, role based access control (admin / user), reusable
auth + role middleware, paginated REST API, and a simple UI to manage tasks.

## Folder Structure

```
project/
  backend/
    config/db.js
    models/User.js
    models/Task.js
    middleware/authMiddleware.js   -> verifies JWT (protect)
    middleware/roleMiddleware.js   -> checks role (authorize)
    controllers/authController.js
    controllers/taskController.js
    controllers/userController.js
    routes/authRoutes.js
    routes/taskRoutes.js
    routes/userRoutes.js
    utils/generateToken.js
    server.js
    .env.example
  frontend/
    src/
      api/axios.js          -> axios instance, attaches JWT automatically
      context/AuthContext.jsx
      components/Navbar.jsx
      components/ProtectedRoute.jsx
      components/Pagination.jsx (reusable)
      pages/Login.jsx
      pages/Register.jsx
      pages/Tasks.jsx
      pages/Users.jsx (admin only)
      App.jsx
      main.jsx
    .env.example
```

## How auth + RBAC works

1. On register/login, backend returns a JWT containing the user id and role.
2. Frontend stores `{ _id, name, email, role, token }` in localStorage and an
   axios interceptor adds `Authorization: Bearer <token>` to every request.
3. `protect` middleware verifies the token and loads `req.user`.
4. `authorize('admin')` middleware checks `req.user.role` - used on `/api/users`.
5. In `taskController`, normal users only see/edit their own tasks, while
   `role === 'admin'` can see and manage everyone's tasks.

## Pagination

`GET /api/tasks?page=1&limit=5` and `GET /api/users?page=1&limit=5` return:

```json
{ "tasks": [...], "page": 1, "totalPages": 3, "totalItems": 12 }
```

The frontend `Pagination` component is reusable - just pass `page`,
`totalPages`, and an `onPageChange(page)` callback.

## Run locally

### Backend

```bash
cd backend
cp .env.example .env   # set MONGO_URI and JWT_SECRET
npm install
npm run dev             # nodemon, runs on http://localhost:5000
```

### Frontend

```bash
cd frontend
cp .env.example .env    # set VITE_API_URL if backend is not on localhost:5000
npm install
npm run dev              # runs on http://localhost:3000
```

Register one user as `admin` (use the role dropdown on the register page) to
test the Users page and admin task visibility.

## Deployment

### 1. MongoDB Atlas
- Create a free cluster at https://www.mongodb.com/cloud/atlas
- Create a database user and whitelist your IP (or 0.0.0.0/0 for simplicity)
- Copy the connection string into `MONGO_URI`

### 2. Backend - Render (or Railway)
- Push the `backend` folder to a GitHub repo
- Create a new "Web Service" on Render, connect the repo
- Build command: `npm install`
- Start command: `npm start`
- Add environment variables: `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRE`, `PORT`
- Render gives you a URL like `https://your-api.onrender.com`

### 3. Frontend - Vercel (or Netlify)
- Push the `frontend` folder to a GitHub repo
- Import the project in Vercel
- Set environment variable `VITE_API_URL=https://your-api.onrender.com/api`
- Build command: `npm run build`, output directory: `dist`
- Deploy - Vercel gives you a live URL

### 4. CORS
The backend already has `app.use(cors())` enabled, so it accepts requests from
your deployed frontend domain by default. For production you can restrict it:

```js
app.use(cors({ origin: 'https://your-frontend.vercel.app' }));
```

## Notes for the assignment
- Code is split by responsibility (routes / controllers / models / middleware)
  so it's easy to explain and extend.
- `authorize(...roles)` is reusable for any future route, not just `/users`.
- `Pagination` component is reusable for any list (tasks, users, etc).

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
