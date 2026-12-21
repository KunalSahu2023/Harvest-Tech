# HarvestTech (v1 · college version)

HarvestTech is a web platform for farmers: farming guides, government schemes, a weather dashboard and user accounts.
It was built in 2024 as a college MERN project (MongoDB, Express.js, React, Node.js) by **Kunal Sahu** (frontend) and
**Naman Jha** (backend), guided by **Er. Yashwant Dev**.

> **This repository is kept as the "before" version.** It only receives bug fixes. The improved version
> (Vite + React + TypeScript, live weather API, proper auth, tests) is built in a new repository.

| Tag | What it is |
|---|---|
| `college-v1` | The original code, exactly as submitted in college |
| `v1.1` | The same app with bugs and bad code fixed (see the list below) |

## Features

- **Home:** hero video and an FAQ accordion about HarvestTech
- **About:** mission, goals and the team
- **Our Services:** E-Learning, Marketplace Price, Government Schemes, Localized Language, Weather, Crop Management (only Government Schemes has a page so far)
- **Government Schemes:** agriculture and farmer-security schemes (PM-KISAN, PMFBY, KCC, eNAM ...)
- **Contact:** address, phone, email and a form that opens your mail app with the message filled in
- **Account:** register and login (Express + MongoDB)
- **Dashboard:** Kharif crop guide and a weather panel

**Known limits of v1:** the weather, crop and scheme content is static sample data (no API). Login does not create a
session, so the dashboard is not protected. Passwords are hashed with md5, which is not safe for real use.
These are fixed in the new version.

## Tech stack

| Part | Technology |
|---|---|
| Frontend | React 18, React Router 6, Axios, react-icons, Create React App |
| Backend | Node.js, Express 4, Mongoose 8 |
| Database | MongoDB Atlas |

## Project structure

```
Harvest-Tech/
├── backend/
│   ├── index.js            Express app: /register, /login, /logout
│   ├── config.js           port + MongoDB connection string
│   └── models/UserModel.js
└── frontend/
    ├── public/
    └── src/
        ├── index.js         routes
        ├── assets/          images and videos
        └── components/pages/
            about/  accordian/  account/  contact/  dashboard/
            footer/  hero/  navbar/  notfound/  services/
```

## Run it locally

**Needs:** Node.js 18 or newer, and a MongoDB Atlas user for the `harvesttech` cluster (or change `backend/config.js`).

1. Backend: create `backend/.env` (it is git-ignored):
   ```
   MONGOUSER=your-atlas-user
   MONGOPASSWORD=your-atlas-password
   ```
   then
   ```bash
   cd backend
   npm install
   npm run dev          # http://localhost:5000
   ```
2. Frontend, in a second terminal:
   ```bash
   cd frontend
   npm install
   npm start            # http://localhost:3000 (API calls are proxied to :5000)
   ```

## API

| Method | Path | Body | Responses |
|---|---|---|---|
| POST | `/register` | `{ name, email, password }` | 201 created · 400 missing fields / password under 6 characters · 409 email already registered |
| POST | `/login` | `{ email, password }` | 200 ok · 400 missing fields · 404 user not found · 401 wrong password |
| POST | `/logout` | none | 200 ok |

## What changed in v1.1 (bug fixes)

- `class` / `for` replaced with `className` / `htmlFor` everywhere (React warnings gone)
- FAQ accordion opens on the first click (a nested click handler toggled it twice) and long answers are no longer cut off
- Login and Register use controlled inputs, show error messages on the page and don't crash when the backend is down
- Register now goes to Login instead of straight to the dashboard
- Backend waits for the user to be saved, validates the input and rejects duplicate emails
- One public navbar (the old copy showed a Logout button to visitors); Logout in the dashboard really calls `/logout`
- Dashboard weather panel no longer shows twice; the sidebar uses real buttons
- Contact form no longer reloads the page; external links open in a new tab; the phone link matches the number shown
- `/govt scheme` route renamed to `/govt-scheme` and given the navbar and footer; unknown URLs show a 404 page
- Weather icons that never loaded (Font Awesome CSS was missing) replaced with react-icons
- A global `input` CSS rule from the Contact page no longer changes inputs on other pages
- Unused files and packages removed

## Team

- **Kunal Sahu:** frontend · [GitHub](https://github.com/KunalSahu2023)
- **Naman Jha:** backend · [GitHub](https://github.com/virtuallynaman)
- **Er. Yashwant Dev:** project guide
