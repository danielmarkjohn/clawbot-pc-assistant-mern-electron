# Jarvis — MERN + Electron Starter (Gemini-ready)

This is a starter scaffold for a **React (client) + Express (server) + Electron** desktop app
that talks to a generative model (Gemini). It is meant as a starting point you can run locally,
fill in your Gemini API key, and extend.

**What is included**
- `client/` — React app (minimal)
- `server/` — Express backend with a `gemini.js` wrapper (fill in real call / keys)
- `electron/` — Electron main script to launch the React app in a desktop window
- `package.json` (root) — convenience scripts to run client, server, and electron together

---

## Quick start (Linux / macOS / Windows with WSL / Git Bash)

1. Clone or unzip the project and `cd` into it:
   ```bash
   cd jarvis-mern-electron
   ```

2. Install root dev tools (optional) and dependencies:
   ```bash
   npm install
   npm run bootstrap
   ```

   This will `npm install` in `client/` and `server/` and install root dev tools (`concurrently`, `wait-on`, `electron`).

3. Add your Gemini API key:
   - Copy `server/.env.example` -> `server/.env` and set `GEMINI_API_KEY=your_key_here`.

4. Run the app (development):
   ```bash
   npm run dev
   ```

   This starts the Express server on port **5000**, the React dev server on **3000**, and then launches Electron that loads `http://localhost:3000`.

---

## Build & packaging
This starter doesn't include a full packaged build pipeline. Once you finish development:
- Build the React app with `cd client && npm run build`
- Adjust `electron/main.js` to load `file://` paths from `client/build`
- Use `electron-builder` or `electron-forge` to produce platform installers.

---

## Notes
- `server/gemini.js` contains a small example of calling a REST-style Generative API using `axios`. Check your provider's docs and adjust the endpoint/client as needed.
- This project is intentionally small and modular so you can plug in `ClaudeBot`, `MoltBot`, or other agent frameworks into `server/agent.js` or `server/gemini.js`.

If you want, I can now:
- Fill in a working Gemini REST call (I used a placeholder because endpoints and auth patterns may change), or
- Add full Electron packaging config (electron-builder) for Windows/macOS/Linux.

Happy hacking — enjoy Jarvis!