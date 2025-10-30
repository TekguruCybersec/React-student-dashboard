# Student Dashboard

A small React + Vite project for managing students (add, edit, delete). This project uses Vite, React 19 and Tailwind for styling. It expects a backend API available via an environment variable.

---

## Features
- List students
- Add a student
- Edit student details
- Delete a student

## Prerequisites
- Node.js 18+ (or a recent LTS)
- npm (comes with Node.js)

## Install
From the project root:

```powershell
npm install
```

## Environment
This project expects an API url in an environment variable named `VITE_API_URL`. Create a `.env` file in the project root with:

```env
VITE_API_URL=http://localhost:3000
```

Replace the URL with your backend address.

## Run (development)
Start the dev server:

```powershell
npm run dev
```

Vite will print the local URL (default http://localhost:5173). If port 5173 is in use Vite will pick another port (see terminal output).

## Build / Preview

```powershell
npm run build
npm run preview
```

## Project structure (important files)

- `index.html` — app entry
- `src/main.jsx` — React bootstrap
- `src/App.jsx` — top-level app
- `src/components/Header.jsx` — header UI
- `src/components/Home.jsx` — main page (lists students)
- `src/components/StudentForm.jsx` — add student form
- `src/components/StudentCard.jsx` — student card + edit/delete
- `src/components/lib/api.js` — API helper functions (fetch/create/update/delete)

## Common issues & troubleshooting

- Failed to resolve import "../lib/api" from `src/components/Home.jsx`:
  - Ensure the import path matches the file location. In this project `api.js` lives under `src/components/lib/api.js`, so the correct import from `Home.jsx` is `./lib/api` (relative to `src/components`).

- Identifier expected / Unterminated string literal / JSX parse errors:
  - Check for stray commas, missing parentheses, or unterminated quotes in your JSX files (common in `App.jsx`, `Home.jsx`, `StudentCard.jsx`, and `StudentForm.jsx`).

- Port 5173 is in use:
  - Vite will try another port automatically. To force a port, set `PORT` when running or set it in your Vite config.

- API errors (CORS, network):
  - Make sure `VITE_API_URL` points to a running backend and that CORS is configured on the backend to allow requests from your dev server.

## Notes & quick fixes I added while debugging
- `src/components/Home.jsx` imports the API helpers using `./lib/api` and maps API functions to the module's exported names (`fetchStudents`, `createStudent`, `updateStudent`, `deleteStudent`).
- `StudentForm` receives an `onSubmit` prop and should be passed the handler function (not a string).

## Contributing
Contributions welcome. Please open an issue or PR with a clear description.

## License
MIT
