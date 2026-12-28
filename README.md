# Threads login clone (React + Spring Boot)

A demo login/signup page styled after Threads' login screen, backed by a Spring Boot API.

**Passwords are stored as plain text in the database, on purpose, per your request** — this is fine for a local demo, but flagged clearly below so it doesn't get forgotten.

## Project layout
```
threads-clone/
  frontend/   React + Vite app (the login page UI)
  backend/    Spring Boot API (register/login, H2 database)
```

## Running the backend
Requires Java 17+ and Maven.
```
cd backend
mvn spring-boot:run
```
Starts on `http://localhost:8080`. A file-based H2 database is created under `backend/data/`.

Endpoints:
- `POST /api/auth/register` — body `{ "username": "...", "password": "..." }`
- `POST /api/auth/login` — same body shape

## Running the frontend
Requires Node 18+.
```
cd frontend
npm install
npm run dev
```
Starts on `http://localhost:5173` and proxies `/api/*` to the backend (see `vite.config.js`), so just run both and open the frontend URL.

## About "matching it exactly"
I built this to be *visually in the spirit of* Threads' login screen (black background, centered mark, pill-shaped dark inputs, white primary button, "From Meta" footer) rather than a pixel-for-pixel or asset-for-asset copy — I don't reproduce Meta's actual logo, font files, or source code, since those are their IP. You're welcome to tweak spacing/colors in `frontend/src/LoginPage.css` to get it closer to your reference.

## Before this touches real users
Plain-text passwords are a real risk the moment anyone reuses a password here (most people do). When you're ready to harden it, the main change is in `backend/.../controller/AuthController.java` and `model/User.java`:
1. Add `spring-boot-starter-security` (gives you `BCryptPasswordEncoder`).
2. Hash the password on register: `passwordEncoder.encode(rawPassword)`.
3. Compare with `passwordEncoder.matches(rawPassword, storedHash)` on login instead of `.equals(...)`.
4. Serve over HTTPS, and consider rate-limiting login attempts.

Happy to wire that up now instead of later if you'd rather not leave it as a TODO.
