# Commitment App - Mobile

Android app for users to create and track Task, Online and In-person commitments. Built with React and packaged with Capacitor.

## Requirements

- Node.js 20.19+ or 22.12+ and npm
- Android Studio with Android SDK 37 (for the Android build)
## Setup

```bash
npm install
cp .env.example .env     # Windows PowerShell: Copy-Item .env.example .env
```

Set `VITE_API_URL` in `.env` to the backend address.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type check and create the production build in `dist` |
| `npm run lint` | Run the linter |
| `npm run test` | Run the unit tests |
| `npm run preview` | Preview the production build |
| `npx cap sync android` | Copy the build into the Android project |
| `npx cap open android` | Open the Android project in Android Studio |

## Tests

Unit tests use Vitest and live next to the code (`*.test.ts`). Run `npm run test`.


## Project structure

```
src/
  components/   reusable UI
  constants/    fixed values, labels and options
  hooks/        shared React logic
  layouts/      page frames
  pages/        one folder per screen
  services/     server calls (api/backend.ts, api/http.ts, native/permissions.ts)
  styles/       CSS files
  types/        TypeScript data shapes
  utils/        helper functions
```

## Backend integration

- Server calls are in `src/services`. Every method in `api/backend.ts` currently throws or returns placeholder data; replace it with real requests using `request()` from `http.ts`.
- Call `setAccessToken(token)` after sign in and sign up. The token is saved and restored after a reload; a 401 response signs the user out. Sign out clears it with `setAccessToken(null)`.
- Search for `TODO (backend)` to find every place that needs attention.
- Full details (fields, validation rules, proposed endpoints) are in the Commitment App Frontend Document.
