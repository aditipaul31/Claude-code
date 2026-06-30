# Student Registration Application

A full-stack student registration portal with **role-based access control (RBAC)**.

- **Frontend:** React 18 + Vite + React Router + Axios
- **Backend:** Spring Boot 3 (Java 17) + Spring Security (JWT) + Spring Data JPA
- **Database:** PostgreSQL (manage it with pgAdmin)

---

## ✨ Features

### Pages
1. **Home** – shows student details (a dashboard summary + a directory table).
2. **Student Registration** – self sign-up; creates a `STUDENT` account.
3. **Login** – authenticate; after login you land on the Home page.
4. **Dashboard** – student history with **add / edit / delete** (CRUD) functionality.

Every page shares a **Navbar**, **Sidebar**, and **Footer**.

### RBAC (Role-Based Access Control)
| Capability                          | Admin | Student |
|-------------------------------------|:-----:|:-------:|
| Home page                           |  ✅   |   ✅    |
| Registration page                   |  ✅   |   ✅    |
| Login page                          |  ✅   |   ✅    |
| View student records                |  ✅   |   ✅    |
| Dashboard (add / edit / delete)     |  ✅   |   ❌    |

RBAC is enforced in **two layers**:
- **Frontend** – `ProtectedRoute` + the sidebar hide/show, based on the user's role.
- **Backend** – Spring Security URL rules + `@PreAuthorize` (the real security boundary).

### Reusable React components
`Button`, `Input`, `Card`, `Icon` (inline SVG set), `Spinner`, and a `StudentForm` —
all under `frontend/src/components/`.

---

## 📁 Folder Structure

```
student-registration-app/
├── README.md
├── docker-compose.yml            # Postgres + pgAdmin (optional convenience)
│
├── frontend/                     # React + Vite app
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── .env                      # VITE_API_BASE_URL
│   └── src/
│       ├── main.jsx
│       ├── App.jsx               # routes
│       ├── index.css             # design tokens (fonts/colors)
│       ├── components/           # reusable UI: Button, Input, Card, Icon, Form, Spinner
│       ├── layouts/              # Navbar, Sidebar, Footer, MainLayout
│       ├── pages/                # Home, Login, Register, Dashboard, NotFound
│       ├── services/             # api.js, authService.js, studentService.js  (API layer)
│       ├── context/              # AuthContext.jsx (auth + role state)
│       └── utils/                # roles.js (RBAC helpers)
│
└── backend/                      # Spring Boot app (Java 17)
    ├── pom.xml
    └── src/main/
        ├── java/com/example/studentregistration/
        │   ├── config/           # SecurityConfig, CorsConfig, DataInitializer
        │   ├── controller/       # AuthController, StudentController
        │   ├── dto/              # request/response objects
        │   ├── entity/           # User, Role, Student
        │   ├── repository/       # Spring Data JPA repositories
        │   ├── security/         # JwtUtil, JwtAuthFilter, UserDetailsService
        │   ├── service/          # AuthService, StudentService
        │   └── exception/        # GlobalExceptionHandler
        └── resources/
            └── application.properties
```

---

## ✅ Prerequisites

Install these first:

| Tool          | Version            | Check                |
|---------------|--------------------|----------------------|
| Node.js + npm | Node 18+ (20 rec.) | `node -v`, `npm -v`  |
| Java JDK      | **17+**            | `java -version`      |
| Maven         | 3.8+               | `mvn -v`             |
| PostgreSQL    | 14+                | `psql --version`     |
| pgAdmin       | 4+ (optional UI)   | —                    |
| Docker        | optional           | `docker -v`          |

---

## 🚀 How to Run (step by step)

### Step 1 — Set up the database

You can use **either** your local PostgreSQL install **or** Docker.

**Option A — Docker (easiest, also starts pgAdmin):**
```bash
cd student-registration-app
docker compose up -d
```
This starts:
- PostgreSQL on `localhost:5432` (db `student_db`, user `postgres`, password `postgres`)
- pgAdmin on `http://localhost:5050` (login `admin@school.com` / `admin`)

> In pgAdmin, register a new server → Host `postgres` (or `localhost`), Port `5432`,
> Username `postgres`, Password `postgres`.

**Option B — Local PostgreSQL + pgAdmin:**
1. Open pgAdmin and connect to your local server.
2. Create a database named **`student_db`**.
3. Make sure the username/password match `backend/src/main/resources/application.properties`
   (defaults: `postgres` / `postgres`). Edit that file if yours differ.

### Step 2 — Run the backend (Spring Boot)
```bash
cd student-registration-app/backend
mvn spring-boot:run
```
- Backend starts on **http://localhost:8080**.
- On first run it auto-creates the tables and **seeds a default admin**:
  - username: **`admin`**
  - password: **`admin123`**

### Step 3 — Run the frontend (React)
Open a **new terminal**:
```bash
cd student-registration-app/frontend
npm install
npm run dev
```
- Frontend starts on **http://localhost:5173** and opens in your browser.

### Step 4 — Use the app
1. Visit `http://localhost:5173`.
2. **Register** a new student account, **or** log in as the seeded admin
   (`admin` / `admin123`).
3. Students can view Home / register / login. Admins additionally get the
   **Dashboard** with add / edit / delete.

---

## 🔌 API Endpoints

| Method | Endpoint              | Access         | Description                |
|--------|-----------------------|----------------|----------------------------|
| POST   | `/api/auth/register`  | Public         | Register a student account |
| POST   | `/api/auth/login`     | Public         | Login, returns JWT         |
| GET    | `/api/students`       | Authenticated  | List all students          |
| GET    | `/api/students/{id}`  | Authenticated  | Get one student            |
| POST   | `/api/students`       | **ADMIN**      | Create a student           |
| PUT    | `/api/students/{id}`  | **ADMIN**      | Update a student           |
| DELETE | `/api/students/{id}`  | **ADMIN**      | Delete a student           |

Authenticated requests must send `Authorization: Bearer <token>`.

---

## ⚙️ Configuration

**Backend** — `backend/src/main/resources/application.properties`:
- `spring.datasource.*` — database URL / credentials
- `app.jwt.secret`, `app.jwt.expiration-ms` — JWT settings (change the secret for production)
- `app.admin.*` — seeded admin credentials
- `app.cors.allowed-origins` — defaults to `http://localhost:5173`

**Frontend** — `frontend/.env`:
- `VITE_API_BASE_URL` — defaults to `http://localhost:8080/api`

---

## 🛠️ Build for production

```bash
# Backend → runnable jar in backend/target/
cd backend && mvn clean package

# Frontend → static files in frontend/dist/
cd frontend && npm run build
```

---

## 🧯 Troubleshooting

- **Backend won't start / DB errors** → confirm PostgreSQL is running and the
  credentials in `application.properties` match your database.
- **CORS errors in the browser** → make sure the frontend runs on port `5173`,
  or update `app.cors.allowed-origins`.
- **401 on the dashboard** → log in again; the JWT may have expired.
- **Port already in use** → change `server.port` (backend) or the Vite `port`
  in `vite.config.js` (frontend).
