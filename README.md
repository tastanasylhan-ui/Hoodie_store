# React Endterm Project - Hoodie Haven

Professional React + Vite single-page application that satisfies endterm requirements for architecture, routing, state management, authentication, API integration, hooks, persistence, and responsive UI.

## Project Description

Hoodie Haven is an e-commerce style SPA with:

- Public pages (`Home`, `About`, `Contact`, `Products`, `Product Details`)
- Protected dashboard with nested routes (`Stats`, `Manage`)
- Simulated authentication with role-based access (`admin`, `user`)
- Theme switcher (light/dark) persisted in `localStorage`
- API CRUD integration through a dedicated services layer

## Tech Stack

- React 19 + Vite
- React Router v6
- Context API
- Fetch API (services layer)
- localStorage
- Modern responsive CSS

## Installation

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Features Checklist

- Clean folder architecture:
  - `components/`
  - `pages/`
  - `layouts/`
  - `hooks/`
  - `services/`
  - `context/`
  - `utils/`
- Routing:
  - `/`
  - `/about`
  - `/contact`
  - `/products`
  - `/products/:id`
  - `/dashboard`
  - `/dashboard/stats`
  - `/dashboard/manage`
  - `/login`
  - `*` (404)
- Nested routes with `<Outlet />`
- Protected routes with `<Navigate />`
- Active navigation styles with `NavLink`
- Product list + product details + search/filter (`useMemo`)
- Add product form + delete product action
- Loading / error / empty states
- Theme switcher + auth persistence in `localStorage`
- Custom hooks:
  - `useLocalStorage`
  - `useDebounce`

## API Layer

All API logic is centralized in `src/services/productsService.js`:

- `getProducts()` - GET
- `getProductById(id)` - GET by id
- `createProduct(payload)` - POST
- `removeProduct(id)` - DELETE

No UI component calls `fetch` directly.

## Authentication Flow

- `AuthProvider` stores users and active session in `localStorage`
- `login` and `logout` are simulated on the client side
- `ProtectedRoute` checks authentication state
- Unauthorized users are redirected to `/login`
- `dashboard/manage` is restricted to `admin`

## Why Context API

Context API is used because the app has shared state needed in many unrelated components:

- `AuthContext`: current user, auth actions, route protection
- `ThemeContext`: theme + toggle behavior
- `StoreContext`: products, dashboard metrics, CRUD state

This avoids prop drilling and keeps business logic centralized.

## How Protected Routes Work

`ProtectedRoute` wraps secure route elements. It:

1. Reads auth state from `AuthContext`
2. If not authenticated, returns `<Navigate to="/login" />`
3. Optionally validates role (`requireRole="admin"`)
4. Otherwise renders children

## useEffect Dependencies Explained

The app uses dependency arrays to keep effects predictable:

- Product loading effect depends on stable setters and runs once on mount
- Cleanup uses `AbortController` to cancel pending requests on unmount
- Debounce effect depends on `value` and `delay`, clears old timers in cleanup
- Success messages auto-hide with timeout cleanup

This prevents memory leaks and stale async updates.

## localStorage Persistence Explained

`useLocalStorage` handles:

- Initial state rehydration after refresh
- Automatic JSON serialization/deserialization
- State + storage synchronization for:
  - auth session
  - registered users
  - theme
  - products cache

## How `<Outlet />` Works

`/dashboard` is the parent route that renders the dashboard shell and `<Outlet />`.
Child routes (`stats`, `manage`) render inside that outlet area, enabling nested navigation and shared layout.

## Project Structure

```text
src/
  components/
  context/
  hooks/
  layouts/
  pages/
  services/
  utils/
```

## Screenshots

Add screenshots here after running the project:

- Home page
- Products page
- Product details page
- Login page
- Dashboard stats/manage
- Theme light/dark comparison
