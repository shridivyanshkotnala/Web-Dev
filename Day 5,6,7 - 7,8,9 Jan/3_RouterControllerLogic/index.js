
import "./loadEnv.js"
import connectDB from './src/db/index.js'
import app from './app.js'






console.log('MONGODB_URI:', process.env.MONGODB_URI)

//mera naam divyansh kotnala hai i want to become a good developer that is my aim 
;(async () => {
  await connectDB()
  app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`)
  })
})()



/*
──────────────────────────────────────────────────────────────────────────────
ENV + PATH HANDLING EXPLANATION (ES MODULES) — READ BEFORE MODIFYING
──────────────────────────────────────────────────────────────────────────────

WHY THIS FILE EXISTS AS THE ENTRY POINT
---------------------------------------
This file is the application entry point. All global configuration such as:
- environment variables
- database connection
- server startup
must happen HERE and ONLY HERE.

No other file should load dotenv or resolve project-level paths.


ES MODULES AND __dirname / __filename
------------------------------------
In CommonJS, Node provides:
  __dirname
  __filename

In ES Modules (import syntax), these DO NOT exist.

Instead, Node provides:
  import.meta.url   → a FILE URL (not a filesystem path)

Example:
  file:///home/user/project/index.js

Filesystem APIs cannot work with URLs.


RECREATING __filename IN ESM
----------------------------
We convert the file URL to a filesystem path using:

  fileURLToPath(import.meta.url)

This gives:
  /home/user/project/index.js

This is the ABSOLUTE path of THIS file.


RECREATING __dirname IN ESM
--------------------------
We extract the directory name from the absolute file path:

  path.dirname(__filename)

This gives:
  /home/user/project

__dirname is STABLE and NEVER changes, regardless of where Node is run from.


WHY NOT process.cwd()
---------------------
process.cwd() returns:
  "where Node was executed from"

This CAN change:
  - running from terminal
  - running from scripts
  - running from Docker
  - running from PM2 / VPS

Using process.cwd() causes silent production bugs.

__dirname always points to the real file location.
This is why production apps use __dirname.


DOTENV LOADING (CRITICAL RULE)
------------------------------
Environment variables are APPLICATION-LEVEL configuration.

They must:
- be loaded ONCE
- be loaded BEFORE anything else
- be loaded at the ENTRY POINT ONLY

Therefore:
  dotenv.config(...) is ONLY allowed in this file.

Never load dotenv in:
  - db/
  - controllers/
  - routes/
  - models/

Doing so causes:
- unpredictable env state
- silent overrides
- debugging nightmares


WHY WE USE AN ABSOLUTE PATH FOR .env
-----------------------------------
We explicitly load .env like this:

  dotenv.config({
    path: path.join(__dirname, '.env')
  })

This guarantees:
- .env is loaded from the same directory as index.js
- behavior is identical in local, VPS, Docker, CI/CD

No assumptions. No ambiguity.


WHY WE LOG ENV VARIABLES HERE (DEBUG ONLY)
------------------------------------------
We log process.env values AFTER dotenv.config()
and BEFORE using them (e.g., before connectDB()).

This is the single safest checkpoint to verify:
- dotenv loaded correctly
- env variables exist

This log MUST be removed after debugging
to avoid leaking secrets.


MODULE RESPONSIBILITY SEPARATION
--------------------------------
Entry file (index.js):
- loads env
- initializes app
- starts server

Database module:
- assumes env already exists
- never loads dotenv
- only focuses on DB logic

This separation is REQUIRED for production-grade apps.


ONE-LINE RULE TO REMEMBER
------------------------
Resolve paths relative to the file (__dirname),
load env once at startup,
and never let modules manage global configuration.

──────────────────────────────────────────────────────────────────────────────
*/
