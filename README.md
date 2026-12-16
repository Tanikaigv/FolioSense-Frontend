# FolioSense frontend

Read versions from top to bottom. Version 1 describes the current foundation; future versions should add only changes since the preceding version, without repeating earlier flows. The backend README documents the matching server routes and database behavior.

## Version 1 — Portal and account flows

### Start and structure

1. Start the backend from `D:\PROGRAMMING\PROJECTS\Library_Management_System` with `npm start` and its MongoDB environment configured.
2. In this folder run `npm install` and `npm run dev`, then open the Vite URL. `npm run build` creates `dist`; `npm run preview` previews the build.
3. `vite.config.js` proxies `/api` and `/admin/users` requests to `http://localhost:8000` during development. Production hosting must forward those paths to the backend and serve the SPA for frontend routes; the Vite development proxy does not apply there.
4. `src/main.jsx` mounts the router and auth provider; `src/App.jsx` declares page routes and role-based redirects. `src/style.css` contains the responsive styling and Tailwind import. Landing fonts and artwork load from external URLs.

### Public pages and registration

- `pages/LandingPage.jsx` renders `/` with login, signup and Access Admin links. `components/Brand.jsx` is shared branding.
- `pages/AuthPage.jsx` renders `/signup`, `/login`, and `/admin-login`. Form fields are local state; API errors are shown on the form.
- Signup sends `POST /api/auth/signup` with `{ name, email, password, mobile_no, address }`. The role checkboxes select at most one optional `preferred_role: "admin" | "owner"`.
- A normal signup returns a token and user: `signin` stores the token and account, then opens the user dashboard. A role request returns no token: the page shows an approval message and the applicant can log in after approval.
- Both login pages send `POST /api/auth/login` with `{ email, password }`. The admin login page accepts a response only when its returned user role is `admin`; general login directs the returned role to the matching dashboard. Backend admin middleware independently enforces access.

### Session and navigation

1. `api/client.js` reads `folio_token` from `localStorage`, attaches `Authorization: Bearer <token>` to requests, serializes JSON when supplied, and raises API errors with their HTTP status.
2. `auth/AuthContext.jsx` stores the current `user`, loading/error state, and session actions. `signin` saves the token and user. `logout` calls `POST /api/auth/logout`, then clears local storage and user state even if that request fails.
3. On startup, the provider calls `auth/session.js` to read the stored token and request `GET /api/auth/me`. The backend verifies it and returns the current active user and role. `admin` goes to `/admin-dashboard`; `user` and `owner` go to `/dashboard`.
4. `components/PublicEntry.jsx` repeats the session check when entering `/`, `/login`, `/signup`, or `/admin-login`: a valid session goes to its dashboard; no token or a 401 displays the requested public page. A 401 removes the invalid token; connection or server errors show a retry instead of deleting it. Session responses for an already changed token are ignored.
5. `App.jsx` sends unauthenticated dashboard/profile visitors to `/login` and sends non-admin visitors away from the admin dashboard. Browser localStorage persists after the tab closes. Tokens expire after three hours; logout removes the browser copy but the backend does not revoke retained copies.

### Shared navigation and profile

1. `components/Shell.jsx` renders the signed-in navigation, username initial, and Profile and Logout menu for both dashboards. Logout returns to `/`.
2. `pages/ProfilePage.jsx` displays `/my-profile` with name, email, mobile number, address and role from auth context.
3. Update profile edits only `name`, `mobile_no`, and `address`; Save sends `PATCH /api/auth/me` with `{ name, mobile_no, address }`, then replaces the context user with the response. Cancel restores current context values.
4. `pages/DashboardPage.jsx` renders the simple welcome page for users and owners and links to the profile.

### Admin dashboard

1. `pages/AdminPage.jsx` renders `/admin-dashboard`. On load it requests `GET /admin/users` and `GET /api/signin-requests`, stores both lists in component state, and shows member/request counts, search, Users and Requests tabs, and errors.
2. Users tab displays user details. Edit sends `PATCH /admin/users/:id` with `{ name, mobile_no, address, role, status }`; delete asks for confirmation, then sends `DELETE /admin/users/:id`. The UI disables deletion of the signed-in admin. The backend also exposes `GET /admin/users/:id`, though this UI uses the list response for editing.
3. When an admin edits their own account, the UI updates auth context; a changed non-admin role sends them to `/dashboard`, while a non-active status clears the local session and sends them to `/login`.
4. Requests tab displays Pending signup requests. Approve/Reject sends `PATCH /api/signin-requests/decision` with `{ user_id: "<request _id>", decision: "approved" | "rejected" }`, then reloads the lists. Approval creates the account in the backend; it does not log the applicant in automatically.
