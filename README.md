# Task Management App

A TypeScript + React + Vite task management app with Auth0 authentication, typed task state, validation, and local persistence.

## Features
- Task dashboard with create, edit, delete, and view actions
- Typed task form validation and task model
- React context-based state management
- Auth0 authentication and protected routes
- Local storage persistence for tasks

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
3. Fill in your Auth0 values in .env:
   ```env
   VITE_AUTH0_DOMAIN=your-tenant.auth0.com
   VITE_AUTH0_CLIENT_ID=your-client-id
   VITE_AUTH0_REDIRECT_URI=http://localhost:5173/callback
   ```
4. In Auth0, create a Single Page Application and add this allowed callback URL:
   ```text
   http://localhost:5173/callback
   ```
5. Start the app:
   ```bash
   npm run dev
   ```

## Notes
- Tasks are stored in localStorage so they persist across refreshes in the browser.
- The app will show a configuration message until the Auth0 environment variables are set.
