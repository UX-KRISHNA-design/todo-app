# Todo List App

A full-stack todo list built with **React (Vite)** on the frontend and **Firebase Firestore** as the database. No separate backend server is needed — the React app talks to Firestore directly.

**Live features:**
- Add, edit, delete, and complete/uncomplete tasks
- Tasks persist in Firestore (survive a page refresh, sync in real time)
- Due dates and priority levels (Low / Medium / High)
- Filter by All / Active / Completed
- Search tasks by keyword
- Sort by date created, priority, or due date

---

## 1. Prerequisites

- [Node.js](https://nodejs.org/) version 18 or higher installed on your computer
- A free [Google account](https://accounts.google.com/) (to use Firebase)
- A code editor (e.g. VS Code) — optional but helpful

Check Node is installed by opening a terminal and running:
```bash
node -v
```
If that shows a version number, you're good.

---

## 2. Create your own Firebase project

This app needs to be connected to *your own* Firebase project — the code in this repo has no live database attached to it yet.

1. Go to [console.firebase.google.com](https://console.firebase.google.com/) and sign in.
2. Click **Add project** (or **Create a project**).
3. Give it a name, e.g. `my-todo-app`. Click **Continue**.
4. You can disable Google Analytics for this project (not needed) — click **Create project**, then **Continue** once it's ready.

### 2a. Create the Firestore database

1. In the left sidebar of your new project, click **Build → Firestore Database**.
2. Click **Create database**.
3. Choose **Start in test mode** (this lets the app read/write while you're building — we'll explain the security rules below). Pick a location close to you, then **Enable**.

### 2b. Register a Web App and get your config keys

1. In the left sidebar, click the **gear icon → Project settings**.
2. Scroll down to **Your apps**, click the **</> (Web)** icon.
3. Give the app a nickname (e.g. `todo-web`), click **Register app**. You do **not** need Firebase Hosting checked at this step.
4. Firebase will show you a code block that looks like this:

```js
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "my-todo-app.firebaseapp.com",
  projectId: "my-todo-app",
  storageBucket: "my-todo-app.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};
```

Keep this tab open — you'll copy these values into the app in the next step.

### 2c. Turn on Email/Password sign-in

This app now includes a login screen (Firebase Authentication), so tasks are private to each signed-in user.

1. In the left sidebar, click **Build → Authentication**.
2. Click **Get started**.
3. Under **Sign-in method**, click **Email/Password**, toggle it **Enable**, then **Save**.

That's it — you don't need to manually create any users. The app's signup screen creates them for you the first time someone registers.

---

## 3. Set up the project on your computer

1. Unzip the project folder and open a terminal inside it.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create your local environment file by copying the example:
   ```bash
   cp .env.example .env
   ```
   (On Windows, you can just duplicate `.env.example` and rename the copy to `.env`.)
4. Open the new `.env` file in a text editor and paste in the values from your Firebase config (step 2b above), one per line:
   ```
   VITE_FIREBASE_API_KEY=AIza...
   VITE_FIREBASE_AUTH_DOMAIN=my-todo-app.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=my-todo-app
   VITE_FIREBASE_STORAGE_BUCKET=my-todo-app.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
   VITE_FIREBASE_APP_ID=1:123456789:web:abcdef123456
   ```
   Save the file. `.env` is already listed in `.gitignore`, so your keys won't accidentally get committed to GitHub.

5. Run the app locally:
   ```bash
   npm run dev
   ```
   Open the URL it prints (usually `http://localhost:5173`) in your browser. You'll see a login screen first — click **Create an account**, enter any email/password (6+ characters), and you'll be signed in. Try adding a task — then refresh the page. If it's still there, Firestore is wired up correctly. You can also check the **Firestore Database** tab in the Firebase console and watch a `tasks` collection appear with your data, and the **Authentication → Users** tab to see your new account listed.

---

## 4. Database security rules

Tasks are private per user. The `firestore.rules` file in this project only lets a signed-in user read, edit, or delete tasks that have their own `userId` on them — never anyone else's. To apply it:

1. In the Firebase console, go to **Firestore Database → Rules**.
2. Replace the contents with what's in this project's `firestore.rules` file.
3. Click **Publish**.

---

## 5. Deploy to Firebase Hosting

1. Install the Firebase CLI globally (one-time):
   ```bash
   npm install -g firebase-tools
   ```
2. Log in:
   ```bash
   firebase login
   ```
   This opens a browser window — sign in with the same Google account you used for the Firebase console.
3. Connect this project folder to your Firebase project:
   ```bash
   firebase use --add
   ```
   Select the project you created in step 2, and when it asks for an alias, type `default`.

   (Alternatively, edit `.firebaserc` in this folder and replace `YOUR-FIREBASE-PROJECT-ID` with your actual project ID from step 2b.)

4. Build the production version of the app:
   ```bash
   npm run build
   ```
   This creates a `dist/` folder with the optimized static site.
5. Deploy:
   ```bash
   firebase deploy --only hosting
   ```
6. When it finishes, it prints a **Hosting URL** like `https://my-todo-app.web.app` — that's your live app link. Open it and confirm tasks add/edit/delete/persist correctly.

Whenever you make changes, repeat steps 4–5 (`npm run build` then `firebase deploy --only hosting`) to publish updates.

---

## 6. Project structure

```
todo-app/
├── src/
│   ├── components/
│   │   ├── AddTaskForm.jsx     # form for adding a task (title, due date, priority)
│   │   ├── TaskItem.jsx        # single task row: checkbox, inline edit, delete
│   │   ├── TaskToolbar.jsx     # filter / search / sort controls
│   │   └── AuthScreen.jsx      # login / signup screen
│   ├── hooks/
│   │   ├── useTasks.js         # all Firestore CRUD logic, scoped to the current user
│   │   └── useAuth.js          # login, signup, logout, session tracking
│   ├── firebase/
│   │   └── config.js           # Firebase SDK initialization (reads from .env)
│   ├── App.jsx                 # main page layout + filtering/sorting logic + auth gate
│   └── index.css               # design tokens + Tailwind
├── firestore.rules             # database security rules (per-user access)
├── firebase.json                # Firebase Hosting config
├── .env.example                 # template for your Firebase keys
└── package.json
```

## 7. How the CRUD maps to Firestore

| Feature | Function (in `useTasks.js`) | Firestore call |
|---|---|---|
| Add a task | `addTask()` | `addDoc()` |
| View all tasks | (automatic) | `onSnapshot()` — real-time listener, so the list also updates live if changed elsewhere |
| Edit a task | `editTask()` | `updateDoc()` |
| Toggle complete | `toggleTask()` | `updateDoc()` |
| Delete a task | `removeTask()` | `deleteDoc()` |

## 8. Troubleshooting

- **"Firebase: Error (auth/operation-not-allowed)" when signing up** → you haven't enabled Email/Password sign-in yet — go back to step 2c.
- **"Couldn't reach the database" error in the app** → double check your `.env` values match the Firebase config exactly, and that you restarted `npm run dev` after editing `.env` (Vite only reads env files on startup).
- **`firebase deploy` says "no project active"** → run `firebase use --add` again, or double-check `.firebaserc` has your real project ID.
- **Tasks don't persist / disappear after refresh** → open the Firebase console → Firestore Database and confirm a `tasks` collection exists with documents in it. If it's empty, the write is failing — check the browser console (F12) for errors, usually a security rules or config mismatch.
- **Blank page after deploy** → make sure `firebase.json` still points `"public": "dist"` and that you ran `npm run build` right before deploying.

## 9. Login / authentication

This build includes email/password login via **Firebase Authentication**:
- New users sign up with an email + password on the login screen (`src/components/AuthScreen.jsx`).
- `src/hooks/useAuth.js` handles signup, login, logout, and keeping you logged in across refreshes.
- Every task is tagged with the creator's `userId` when saved (see `src/hooks/useTasks.js`), and the Firestore query only fetches tasks matching the current user's ID — so each person only ever sees their own list.
- `firestore.rules` enforces this on the database side too, so it's not just hidden in the UI — it's actually blocked at the data layer.

Firebase Authentication issues a JWT (JSON Web Token) behind the scenes to prove who's signed in on every request — so this satisfies the "Basic user login (JWT auth)" requirement without needing to hand-roll a JWT system.
