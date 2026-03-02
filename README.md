# VITALS Dashboard (Firebase Edition)

VITALS is a React + Vite dashboard using Firebase Auth (email verification link) and Firestore for live analytics data.
🔗Link for our site : https://vitals-41fc1.web.app/

## Stack

- Frontend: React, Tailwind, Recharts, Lucide
- Auth: Firebase Email Link Sign-In
- Data: Cloud Firestore
- Hosting: Firebase Hosting

## Local setup (VS Code)

1. Install dependencies:

```bash
npm install
```

2. Copy env values:

```bash
cp .env.example .env
```

3. Fill all `VITE_FIREBASE_*` values from Firebase console.

4. Start app:

```bash
npm run dev
```

5. Open:

- [http://localhost:5173](http://localhost:5173)

## Firebase collections used

- `admin_profiles`
  - `email`, `display_name`, `role`, `is_active`
- `staff`
  - `full_name`, `role`, `department`, `is_on_duty`
- `patients`
  - `patient_name`, `department`, `status`, `admission_time`
- `tickets`
  - `issue_title`, `department`, `issue_type`, `priority`, `status`, `created_at`, `resolved_at`
- `daily_metrics`
  - `date`, `new_tickets`, `resolved_tickets`, `avg_wait_time_mins`

## Deploy to Firebase Hosting (no Git required)

1. Install Firebase CLI:

```bash
npm i -g firebase-tools
```

2. Login:

```bash
firebase login
```

3. Set your Firebase project:

```bash
firebase use --add
```

4. Deploy:

```bash
npm run deploy:firebase
```

Your site will be available on:

- `https://<project-id>.web.app`
- `https://<project-id>.firebaseapp.com`

## Commands

- `npm run dev` - local development
- `npm run build` - production build
- `npm run preview` - preview built app
- `npm run deploy:firebase` - deploy hosting + Firestore rules/indexes


