# think+ (Next.js + Firebase)

>A small Next.js 15 app (App Router) that uses Firebase Authentication and Firestore. It includes a cookie-based session wrapper, server actions for sign-up/sign-in, and client-side Firebase SDK for Firestore reads/writes that require user authentication.

This README explains how to run the project locally, the authentication/session design, the Firestore structure, and common troubleshooting steps.

---

## Table of Contents
- Project overview
- Prerequisites
- Install & run
- Environment variables
- Development notes
- Authentication & session flow
- API endpoints
- Firestore data model
- Security rules
- Common issues & troubleshooting

---

## Project overview

- Next.js 15 (App Router)
- React 18 + TypeScript
- Firebase (client SDK) for Auth and Firestore
- firebase-admin (server) for minting custom tokens
- Cookie-based session (signed) used as the canonical server-side session

The app contains features like courses, quizzes/tests, blog, contact form, and enrollments.

## Prerequisites

- Node 18+ (use the same Node major as your environment)
- npm or yarn
- A Firebase project with Firestore and Authentication enabled (email/password provider)

If you plan to run server-side admin features locally (custom token minting), set up a service account and point `GOOGLE_APPLICATION_CREDENTIALS` at the JSON key file. On Firebase Hosting / Cloud Functions the environment provides application default credentials.

## Install & run

1. Install dependencies

```powershell
npm install
```

2. Start the dev server

```powershell
npm run dev
```

Notes:
- If you change `next.config.ts` (for example to add remote image hosts), you must restart the dev server for the change to take effect.

## Environment variables

Preferred variables (set in `.env` or your hosting environment):

- `AUTH_SECRET` or `NEXTAUTH_SECRET` — secret used to sign the cookie session (replace the dev fallback in production)
- `GOOGLE_APPLICATION_CREDENTIALS` — path to a service account JSON (only required for local admin operations, e.g., minting custom tokens via `firebase-admin`). On Firebase Hosting/Functions, ADC is available automatically.

Note: The Firebase config object is stored in `src/firebase/config.ts` for local/dev usage. In production, Firebase App Hosting can automatically provide credentials when calling `initializeApp()` with no args.

## Development notes

- The app uses a dual-session approach:
	- A signed server cookie `tp_session` is the canonical server session (stored via `src/lib/auth/session.ts`).
	- The Firebase Client SDK is used to authenticate the browser (so Firestore requests include `request.auth`).
	- A server API (`/api/auth/custom-token`) mints a short-lived custom token via `firebase-admin` so the client can sign in silently based on the cookie session.

## Authentication & session flow

1. User submits sign-up/sign-in form which calls server actions in `src/app/login/actions.ts`.
2. On success, server actions create a signed cookie session using `createSession(...)`.
3. The client provider (`src/firebase/client-provider.tsx`) detects the cookie session and, if the Firebase client isn’t signed in, requests `/api/auth/custom-token` and signs in via `signInWithCustomToken`.
4. Client-side components that need Firestore read/write (e.g., `EnrollCard`) use the client Firestore SDK so Firestore rules see a valid `request.auth.uid`.
5. Logout flow clears the cookie (`/api/logout`) and signs out the Firebase client.

Important files:
- `src/lib/auth/session.ts` — cookie create/read/destroy helpers
- `src/app/login/actions.ts` — server actions to sign up / sign in and create the cookie
- `src/app/api/session/route.ts` — returns `{ loggedIn, user }` for client checks
- `src/app/api/logout/route.ts` — clears the cookie
- `src/app/api/auth/custom-token/route.ts` — mints custom tokens via `firebase-admin`

## API endpoints

- `GET /api/session` — returns session status (used by header and client-provider)
- `POST /api/logout` — clears the session cookie
- `POST /api/auth/custom-token` — issues a Firebase custom token for the session user (used to sign the client SDK)

## Firestore data model

Top-level collections and example docs used by the app:

- `students/{userId}` — user profiles (doc id = Firebase Auth uid)
	- Subcollection: `students/{userId}/enrollments/{courseId}` — enrollment docs with fields: `userId`, `courseId`, `status`, `enrolledAt`
- `contactMessages/{autoId}` — contact form submissions
- `courses/{courseId}` — course metadata (static JSON also used)

Use the Firebase Console to view data:

https://console.firebase.google.com/project/<your-project-id>/firestore/data

## Security rules

The repository includes `firestore.rules`. Key points:

- Students can only read/write their own profile and their enrollments subcollection.
- Courses are publicly readable.

If you get `permission-denied`, ensure:
1. The client is signed into Firebase (check `firebase.auth().currentUser`).
2. Your Firestore rules allow the operation.
3. If performing a server-side privileged write, use `firebase-admin` (service account) instead of the client SDK.

## Troubleshooting & common fixes

- Error: `Invalid src prop ... hostname "..." is not configured under images` —
	- Add the hostname to `images.remotePatterns` in `next.config.ts` and restart dev server.

- Error: `PERMISSION_DENIED` when writing enrollments —
	- Ensure the Firebase client is signed in and that Firestore rules allow the authenticated user to write to that path. The app signs the client via custom token once the cookie session exists.

- Dev server changes not applied after editing `next.config.ts` — restart the dev server.

## Next steps / improvements

- Add a dashboard “My Courses” that lists enrollments using `listEnrollments(userId)` from `src/firebase/server.ts` or client-side queries.
- Add server-rendered redirects with `next/router` + preserving `next` query to return users to their desired page after login.

---

If you want, I can also commit a minimal admin dashboard page that lists `contactMessages` and `enrollments` to simplify review without opening the Firebase Console. Would you like that?
