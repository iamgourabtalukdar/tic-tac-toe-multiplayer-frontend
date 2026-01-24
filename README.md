# 🎮 Tic Tac Toe — Real-time Multiplayer

A production-minded, real-time Tic Tac Toe app split into a lightweight JavaScript frontend and a Node-based multiplayer backend — designed for low-latency matches, clear game state handling, and easy local/dev deployment.

---

## 🤔 Why I Built This

As a compact, networked game it’s an ideal vehicle to demonstrate pragmatic decisions around real-time event handling, game-state consistency, and developer ergonomics. I built this project to explore:

- Deterministic game-state synchronization across unreliable networks.
- A minimal yet robust socket protocol for matchmaking and in-game events.
- A split-front/back architecture that’s easy to deploy, test, and scale.
- A recruiter-friendly example of full-stack engineering: thoughtful APIs, error handling, and deployable services.

---

## ✨ Features

### Core Product Features (What it does)

- Real-time multiplayer Tic Tac Toe with 1v1 matchmaking.
- Game lifecycle management: create/join games, start, move, win/draw detection, and graceful game tear-down.
- Persistent game record (optional depending on backend storage) for post-game analytics.

### Real-time / Multiplayer (Why it matters)

- Low-latency socket-based messaging ensures moves appear almost instantly for both players.
- Deterministic move validation on the server prevents cheating and divergent states.
- Matchmaking layer supports quick pairing and re-connection flows.

### Developer Experience (How it's built for devs)

- Clear, minimal API (REST for management + WebSocket/Socket.IO for real-time events).
- Single-command local start for frontend and backend in development.
- Sample environment configuration and seed/test users to exercise the flow quickly.

### Quality, Observability & Safety

- Defensive validation of moves and game state on the server.
- Simple unit and integration tests shape core logic (game rules, win detection).
- Considerations for rate limiting and basic input sanitization exist to harden the public surface.

---

## 🧩 Tech Stack

| Category     | Technologies                         |
| ------------ | ------------------------------------ |
| Frontend     | React, TailwindCSS, Socket.IO-Client |
| Backend      | Node.js, Express.js, Socket.IO       |
| Database     | MongoDB                              |
| Integrations | OAuth (Google)                       |

---

## 🚀 Quickstart — Run It Locally

1. Clone the repos:
   - Frontend: https://github.com/iamgourabtalukdar/tic-tac-toe-multiplayer-frontend
   - Backend: https://github.com/iamgourabtalukdar/tic-tac-toe-multiplayer-backend

2. Backend
   - cd tic-tac-toe-multiplayer-backend
   - create .env file and add key-value
   - npm install
   - npm run dev
   - By default the backend listens on http://localhost:4000 (adjust via .env)

3. Frontend
   - cd tic-tac-toe-multiplayer-frontend
   - create .env file and add key-value
   - npm install
   - npm start
   - Open http://localhost:5173 (adjust via .env)

Core developer flows:

- Open two browser windows, create a game in one, join via second (matchmaking link or code).
- Play moves and observe synchronized state and outcome detection.

---

## 🔌 API & Socket Overview (high level)

REST (examples)

- POST /games — create a new game (returns gameId, player token)
- GET /games/:id — fetch current game metadata and board
- POST /auth/login — Authentication implemented based on cookie

WebSocket / Socket.IO Events (examples)

- client -> server: join-game { gameId, playerToken }
- server -> client: joined { playerId, board, turn }
- client -> server: make-move { gameId, position }
- server -> client: move-made { position, board, nextTurn, result }
- server -> client: error { code, message }

Notes:

- All game-modifying actions are validated server-side.
- Server emits authoritative state after each valid event.

---

## 🔒 Security & Production Considerations

- Authoritative server-side validation prevents client tampering.
- Keep secrets out of client bundles; use short-lived session tokens or JWTs.
- Rate-limit move requests and matchmaking attempts to reduce abuse.
- For production scale, use Redis for ephemeral game state and Pub/Sub across instances.
- Use TLS (HTTPS/WSS) and standard OWASP controls for any public deployment.

---

## 🧭 Roadmap (next steps that demonstrate growth)

- Persistent player accounts, ratings, and rematch flows.
- Spectator mode and live match replays.
- Mobile-friendly UI and accessibility improvements.
- Tournament mode and persistent leaderboards.

---

## 📎 Project Links

- Live demo: https://tic-tac-toe-multiplayer-frontend.onrender.com
- Frontend repo: https://github.com/iamgourabtalukdar/tic-tac-toe-multiplayer-frontend
- Backend repo: https://github.com/iamgourabtalukdar/tic-tac-toe-multiplayer-backend

---

## ✍️ Contribution & Contact

This repo reflects a focused, production-aware sample of full-stack engineering. If you’re a recruiter or engineering manager and want to walk through the architecture or a short demo, I’d be happy to schedule a quick session. Reach me via my GitHub profile: iamgourabtalukdar.

---

## 📜 License

MIT — feel free to reuse or adapt for demos and interview projects.
