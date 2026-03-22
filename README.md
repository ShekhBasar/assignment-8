# Assignment 8 - To-Do App (Backend + Frontend)

This is my Assignment 8 project where I connected backend APIs with React frontend.

Tech used:
- Backend: Node.js + Express.js + MongoDB (Mongoose)
- Frontend: React.js (Vite) + Axios

Features done:
- add task
- get task list
- update task
- delete task
- mark complete/incomplete
- search by title

Note: I rewrote important files in simpler style after mentor feedback.

---

## Project Structure

```
Assignment 8/
  backend/
    server.js
    .env.example
    config/db.js
    models/Task.js
    controllers/taskController.js
    routes/taskRoutes.js
  frontend/
    index.html
    package.json
    .env.example
    src/
      App.jsx
      App.css
      main.jsx
      services/taskApi.js
      components/
        AddTask.jsx
        TaskList.jsx
        TaskItem.jsx
```

---

## Backend Setup

1. Go to backend folder:
   - `cd backend`
2. Install packages:
   - `npm install`
3. Create `.env` file using `.env.example`:
   - `PORT=5000`
   - `MONGO_URI=mongodb://127.0.0.1:27017/todo_app`
4. Run backend server:
   - Development: `npm run dev`
   - Production: `npm start`

Backend URL: `http://localhost:5000`

---

## Frontend Setup

1. Open new terminal and go to frontend folder:
   - `cd frontend`
2. Install packages:
   - `npm install`
3. Create `.env` file using `.env.example`:
   - `VITE_API_URL=http://localhost:5000/api/tasks`
4. Run frontend:
   - `npm run dev`

Frontend URL: Vite will show URL (usually `http://localhost:5173`)

---

## REST APIs

- `GET /api/tasks` -> get all tasks
- `GET /api/tasks/:id` -> get single task
- `POST /api/tasks` -> create task
- `PUT /api/tasks/:id` -> update task
- `DELETE /api/tasks/:id` -> delete task

Search support:
- `GET /api/tasks?q=keyword`

---

## Sample Request Bodies

Create task (`POST /api/tasks`):
```json
{
  "title": "Learn Express",
  "completed": false
}
```

Update task (`PUT /api/tasks/:id`):
```json
{
  "title": "Learn Express deeply",
  "completed": true
}
```

---

## Postman Testing Steps

1. Start backend server.
2. Test create task:
   - Method: POST
   - URL: `http://localhost:5000/api/tasks`
3. Test get all tasks:
   - Method: GET
   - URL: `http://localhost:5000/api/tasks`
4. Copy one task `_id` and test:
   - GET single: `http://localhost:5000/api/tasks/<id>`
   - PUT update: `http://localhost:5000/api/tasks/<id>`
   - DELETE: `http://localhost:5000/api/tasks/<id>`
5. Test search:
   - `http://localhost:5000/api/tasks?q=learn`

---

## Deployment

### Backend on Render
1. Push backend code to GitHub.
2. Create new Web Service in Render.
3. Set root directory to `backend`.
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables:
   - `PORT=10000` (optional; Render sets this automatically)
   - `MONGO_URI=<your_mongodb_connection_string>`

### Frontend on Netlify
1. Push frontend code to GitHub.
2. Create site on Netlify from GitHub repo.
3. Base directory: `frontend`
4. Build command: `npm run build`
5. Publish directory: `frontend/dist`
6. Add environment variable:
   - `VITE_API_URL=<your_render_backend_url>/api/tasks`

Important: if Netlify shows 404, check:
- Base directory is correct
- Build command is correct
- Publish directory is correct
- Then clear cache and redeploy

---

## Submission Details (Fill Before Final Submit)

- GitHub Repo Link: `[PASTE_GITHUB_LINK]`
- Backend Deployed Link (Render): `[PASTE_RENDER_LINK]`
- Frontend Deployed Link (Netlify): `[PASTE_NETLIFY_LINK]`
- Google Form Link: `[PASTE_GOOGLE_FORM_LINK]`

---

## My Learning Notes (genuine)

Things that actually confused me while doing this assignment:

1. MongoDB connection string
   - At first I forgot to create `.env`, so backend was not connecting.
   - After adding `MONGO_URI`, backend started working.

2. Frontend not loading tasks
   - UI open ho raha tha but tasks nahi aa rahe the.
   - I learned that `VITE_API_URL` must point to backend `/api/tasks` URL.

3. Update and delete by id
   - I was not sure how `:id` is passed.
   - Then I understood `req.params.id` in backend and `_id` from Mongo document in frontend.

4. Deployment confusion
   - Netlify once showed "Page not found" because settings were wrong.
   - Fix was: correct base/publish settings and redeploy.

I still need more practice, but now I can explain each file and API flow in simple words.

---

## Files Reworked After Feedback

- `backend/controllers/taskController.js`
- `frontend/src/App.jsx`
- `backend/config/db.js`
- `README.md`
