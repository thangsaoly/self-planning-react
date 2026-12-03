/**
 * Root launcher for container hosts (e.g. Pterodactyl / Nodaroo) that clone the
 * full repository and execute `node index.js` from the repo root by default.
 * Installs backend dependencies in `server/` if missing and starts `server/server.js`.
 */
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const serverDir = path.join(rootDir, "server");
const serverNodeModules = path.join(serverDir, "node_modules");

// Panel startup only runs `npm install` at the repo root; install backend deps here.
if (!fs.existsSync(serverNodeModules)) {
  console.log("[bootstrap] Installing backend dependencies in ./server ...");
  execSync("npm install --omit=dev", { cwd: serverDir, stdio: "inherit" });
}

// Support placing `.env` either at repo root (/home/container/.env) or inside server/.env.
const rootEnv = path.join(rootDir, ".env");
if (fs.existsSync(rootEnv) && typeof process.loadEnvFile === "function") {
  process.loadEnvFile(rootEnv);
}

// Run from `server/` so `server/.env` and default `./database.sqlite` resolve consistently.
process.chdir(serverDir);
await import("./server/server.js");
