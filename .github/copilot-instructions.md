<!-- Guidance for AI coding agents working in this workspace -->
# Copilot Instructions — Mission July workspace

Purpose: Help AI agents quickly be productive in this repository of Node/Express tutorial projects.

1) Big picture
- This repository is a collection of per-day sample apps (see top-level folders named like `Day 5 - 7 Jan`).
- Each sample is a small Express + Mongoose app with the common layout: `app.js` or `index.js` entry, `src/controllers`, `src/models`, `src/routes`, `src/utils`, `src/middlewares`.
- Projects use ES Modules (`"type": "module"` in `package.json`) so use `import`/`export` and file-URL handling (see `index.js`).

2) Canonical entry & env rules (critical)
- Prefer the `index.js` file at a sample root as the application entry point. `index.js` is responsible for:
  - Loading environment variables (via `loadEnv.js` / `dotenv`) ONCE at startup.
  - Establishing DB connection (`src/db/index.js`).
  - Starting the HTTP server.
- Do not move or duplicate dotenv loading into lower-level modules; follow the comment block in `index.js` about dotenv and __dirname/ESM.

3) Common patterns to follow (examples)
- Error handling: code throws `new ApiError(status, message)` and uses an error-handling middleware. See `src/utils/ApiError.js` and examples in `src/controllers/user.js`.
- Success responses: use `new ApiResponse(status, data, message)` from `src/utils/ApiResponse.js` rather than writing ad-hoc JSON.
- Async controllers: wrap route handlers with `asynchandler(fn)` (from `src/utils/asynchandler.js`) so rejected promises forward to Express `next()`.
- Authentication & tokens: JWT-based, cookies used for `accessToken` and `refreshToken`. Refresh tokens are persisted on the `User` model (see `src/controllers/user.js`).
- File uploads: `multer` middlewares are applied in routes (e.g., `upload.fields([...])`) before controllers — do not move upload handling into controller logic.
- Route structure: routers are mounted in `app.js` with prefixes (example: `app.use('/api/v1/users', userRoutes)`).

4) Integration points & external services
- Cloudinary helper: `src/utils/cloudinary.js` — image uploads flow: multer -> local path -> `uploadToCloudinary()` -> store URL on model.
- Database: `mongoose` used across projects in `src/db` and `src/models`.
- Environment variables the agents will commonly encounter: `PORT`, `MONGODB_URI`, `REFRESH_TOKEN_SECRET`, `CORS_ORIGIN`. See `.env` files next to sample roots.

5) Developer workflow & run commands (how humans run these samples)
- Typical steps for a sample folder (example path):
  - `cd "Day 5 - 7 Jan/3_RouterControllerLogic"`
  - `npm install`
  - Start with the entrypoint (recommended): `node index.js` or `npx nodemon index.js` (many `package.json` files in samples do not define a `start` script).
- If a folder has only `app.js`, ensure you run the correct file that loads env & DB. Prefer `index.js` when present.

6) Code-editing conventions specific to this repo
- Preserve the `src/*` layering. Controllers should thinly coordinate models, utils, and middlewares; heavy logic belongs in `src/utils` or model methods.
- Use the project-provided helpers: `ApiError`, `ApiResponse`, `asynchandler` — follow their shapes exactly.
- Do not silently change dotenv loading or path-resolution behavior (see the long comment block in `index.js`). If a change is necessary, call it out and run a quick manual test by starting the entry point.

7) Files to inspect when making changes (high value)
- `index.js` — entrypoint and env rules for a sample.
- `app.js` — Express app wiring and route prefixes.
- `src/controllers/user.js` — canonical controller patterns (validation, upload logic, token handling).
- `src/utils/ApiError.js`, `src/utils/ApiResponse.js`, `src/utils/asynchandler.js` — shared response/error primitives.
- `src/middlewares/multer.js` and `src/utils/cloudinary.js` — file upload flow.

8) Safety & testing notes
- These are learning/example apps: there are no automated tests in the repo. Before changing global behavior (env loading, DB connection logic), run the app manually in its sample folder and verify basic flows (register, login, upload).

If anything important is missing or you'd like me to include repository-wide scripts (e.g., a recommended `start` script), tell me which sample(s) you run most and I will update this file.
