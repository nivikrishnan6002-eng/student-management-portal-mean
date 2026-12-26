# Student Management Portal (MEAN Stack)

A student records portal built with Angular, Node.js, Express and MongoDB.

## Features
- Create, view, update and delete student records
- Search by student name, ID or email
- Form validation in Angular and Mongoose
- Department, year and active/inactive status
- Responsive dashboard with summary cards

## Project structure
```text
student-management-portal-mean/
├── api/
│   ├── models/Student.js
│   ├── app.js
│   └── [...path].js
├── frontend/
│   ├── src/app/app.component.ts
│   ├── src/app/app.component.html
│   ├── src/app/student.service.ts
│   ├── src/main.ts
│   └── src/styles.css
├── .env.example
├── .gitignore
├── package.json
├── server.js
└── vercel.json
```

## Requirements
- Node.js 20 or later
- npm
- MongoDB Atlas account

## Run locally (Windows PowerShell)
1. Extract the ZIP and open the project root folder in VS Code.
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Create your local environment file:
   ```powershell
   Copy-Item .env.example .env
   ```
4. Open `.env` and replace the sample `MONGODB_URI` with your MongoDB Atlas connection string. Do not upload `.env` to GitHub.
5. Start the API:
   ```powershell
   npm start
   ```
6. In a second terminal, build the Angular frontend:
   ```powershell
   npm run build
   ```
   For local UI development, open a second terminal and run `npm run start --workspace frontend`, then visit `http://localhost:4200`. The included proxy forwards `/api` calls to port 5000.

The API health check is `http://localhost:5000/api/health`. The Angular app uses `/api/students`; for local development, configure an Angular proxy or deploy frontend and API together on Vercel.

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API status |
| GET | `/api/students` | List/search students |
| POST | `/api/students` | Add student |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete student |

## Vercel deployment
1. Push the complete project root to a GitHub repository.
2. Import that repository into Vercel. Keep the **Root Directory** as `./` (project root).
3. Use the included `vercel.json`; build command is `npm run build` and output directory is `frontend/dist/student-management-portal/browser`.
4. In Vercel Project Settings → Environment Variables, add `MONGODB_URI` with the real MongoDB Atlas connection string for Production (and Preview if needed).
5. Deploy and test `/api/health`, then add a student and confirm it appears after refresh.

## Validation
Student ID and name are required; email format is checked; phone must be 10 digits; department and status are restricted to listed values; year must be 1–5. MongoDB also enforces unique student ID and email.

## Security note
Use a dedicated MongoDB database user with a strong password. Keep `.env` out of GitHub and never paste database credentials into public files.
