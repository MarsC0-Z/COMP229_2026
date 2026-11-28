# MyPortfolio – COMP229 Full Stack Portfolio (MERN)

React (Vite) frontend in `client/`, Express + MongoDB backend in `server/`.

## Setup

1. `npm install` (in this folder) and `cd client && npm install`
2. Create `.env` in this folder:

```
PORT=3000
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/Portfolio?retryWrites=true&w=majority
JWT_SECRET=<any long random string>
ADMIN_NAME=Portfolio Admin
ADMIN_EMAIL=admin@portfolio.com
ADMIN_PASSWORD=<admin password>
```

3. `npm run seed` – creates the admin account (role `admin`) and starter projects/qualifications
4. `cd client && npm run dev` – frontend on http://localhost:5173, API on http://localhost:3000

## Roles

- **Admin** (seeded account): create, edit and delete projects, qualifications and contact messages.
- **User** (anyone who signs up): can view projects and qualifications and send a contact message.

## API

| Method | URL | Access |
| --- | --- | --- |
| POST | /auth/signin | public |
| GET | /auth/signout | public |
| POST | /api/users | public (sign up) |
| GET, DELETE | /api/users | admin |
| GET, PUT, DELETE | /api/users/:userId | owner or admin |
| GET | /api/projects, /api/projects/:id | public |
| POST, PUT, DELETE | /api/projects[/:id] | admin |
| GET | /api/qualifications, /api/qualifications/:id | public |
| POST, PUT, DELETE | /api/qualifications[/:id] | admin |
| POST | /api/contacts | public (contact form) |
| GET, PUT, DELETE | /api/contacts[/:id] | admin |
