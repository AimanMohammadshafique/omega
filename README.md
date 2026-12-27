# OMEGA BATTLE ROYALE

A modular browser-based 3D frontier-survival prototype built with Three.js, Rapier, Vite, Node.js and WebSocket.

## What works in this build

- Three.js 3D scene with procedural low-relief terrain, instanced forest, settlement buildings, terrain-conforming roads and a small lake.
- WebGPU renderer attempt with automatic WebGL fallback.
- Rapier physics world and a controllable player capsule.
- WASD movement, Shift sprint, Space jump, mouse look and C camera toggle (FPS/TPS).
- Premium menu, settings, graphics presets, render scale, ambient sound toggle, HUD, FPS counter and minimap.
- Shrinking exploration boundary visualization and timer.
- Basic Node test suite for server-side input validation.
- Local WebSocket server with join/leave, snapshots, remote player interpolation and basic movement sanity checks.
- Optional PostgreSQL connection hook through `DATABASE_URL`.

## Important prototype limits

This is the first runnable project foundation, not a finished commercial-scale Battle Royale. It currently has no matchmaking service, account system, persistent player profiles, loot interactions, combat gameplay, character animation rig, advanced occlusion/streaming pipeline, or production-grade anti-cheat. The WebSocket server is a small prototype session relay with validation; it is not ready for public competitive deployment. The visible environment is procedurally assembled from original primitive assets and is not a high-resolution photorealistic asset pack.

The game currently focuses on non-graphic exploration and movement systems. Future gameplay systems should use fictional, non-real-world equipment and effects.

## Requirements

- A modern browser with WebGL2; WebGPU is optional
- For local development: Node.js 20.19 or newer
- For browser-only development: GitHub Codespaces (the `.devcontainer` setup selects Node.js 22 automatically)

## Browser-only setup (VS Code in the browser)

The lightweight `vscode.dev` / `github.dev` editor does not provide a Node.js terminal or run the game server. Use this repository inside **GitHub Codespaces** to keep working in a browser-based VS Code while getting a cloud terminal and Node.js runtime.

1. Create a GitHub repository and upload the contents of this project folder (not the ZIP file itself).
2. On the repository page, select **Code → Codespaces → Create codespace on main**.
3. Codespaces reads `.devcontainer/devcontainer.json` and runs `npm install` when the environment is created.
4. Open the integrated terminal in the Codespace and follow the run commands below. Ports 5173 and 3001 are configured for forwarding.

## Local install

For local development, open this folder in VS Code Desktop. In its integrated terminal run:

```bash
npm install
```

## Run the game

Open **Terminal 1**:

```bash
npm run dev
```

Open **Terminal 2**:

```bash
npm run server
```

Then open the forwarded **OMEGA game** port (5173) from the Codespaces **Ports** panel, or visit `http://127.0.0.1:5173` for local development. The WebSocket client automatically selects the correct local or Codespaces address.

The game can also run in local exploration mode when the WebSocket server is not running. To test multiplayer, open the game in two browser tabs on the same PC and start both sessions while the server is running.

## Controls

| Key / action | Result |
|---|---|
| W A S D | Move |
| Mouse | Look around while pointer is captured |
| Shift | Sprint |
| Space | Jump |
| C | Toggle first-person / third-person camera |
| Esc | Release mouse; press again to leave session |
| Click game view | Capture mouse again |

## PostgreSQL (optional)

Copy `.env.example` to `.env`, set `DATABASE_URL`, and start the server. PostgreSQL is only connection-checked in this foundation; game data is not persisted yet.

## Project structure

```text
omega-battle-royale/
├── client/
│   ├── index.html
│   ├── css/               # Main theme, menu/settings, HUD
│   └── js/                # Renderer, world, physics, player, UI, networking
├── server/
│   ├── database/          # Optional PostgreSQL pool
│   ├── network/           # Session room management
│   ├── security/          # Input validation
│   ├── shared/            # Server config
│   └── server.js
├── package.json
├── vite.config.js
└── README.md
```
