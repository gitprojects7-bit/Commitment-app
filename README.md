# Commitment App

Commitment App contains two separate frontend applications maintained in one repository.

## Projects

### 1. Admin Web
A browser-based administrator dashboard built using React, TypeScript and Vite.

Location: `admin-web/`

Run locally:

```bash
cd admin-web
npm install
```

Create `.env` using `.env.example` and configure `VITE_API_URL`.

```bash
npm run dev
```

Build:

```bash
npm run build
```

### 2. Commitment Mobile
A React and TypeScript mobile application packaged for Android using Capacitor.

Location: `commitment-mobile/`

Run locally:

```bash
cd commitment-mobile
npm install
```

Create `.env` using `.env.example` and configure `VITE_API_URL`.

```bash
npm run dev
```

Build the frontend:

```bash
npm run build
```

Android development:

```bash
npx cap sync android
npx cap open android
```

Android builds require Android Studio and the Android SDK.

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- Android Studio and Android SDK for Android development

## Backend Integration Status

This repository currently contains the frontend applications.

Backend implementation and API integration are pending.

Backend developers should review the API service files in each project's `src/services/` directory and replace placeholder implementations with actual backend requests.

Search for `TODO (backend)` to identify pending integration work.

Both applications use `VITE_API_URL` to configure the backend server address.

## Environment Configuration

Each application has its own `.env.example`.

Copy it to `.env` and configure the backend URL before running the application.

Never commit actual `.env` files, passwords, API secrets or credentials.

## Repository Structure

```text
Commitment App/
├── admin-web/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── README.md
│
├── commitment-mobile/
│   ├── src/
│   ├── public/
│   ├── android/
│   ├── align/
│   ├── package.json
│   └── README.md
│
├── .gitignore
└── README.md
```