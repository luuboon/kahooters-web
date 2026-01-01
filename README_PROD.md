# Kahooters Web (Next.js PWA)

Real-time multiplayer quiz game built with Next.js as a Progressive Web App.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square)](https://react.dev)
[![Socket.IO](https://img.shields.io/badge/Socket.IO-4-black?style=flat-square)](https://socket.io)
[![PWA](https://img.shields.io/badge/PWA-Ready-green?style=flat-square)]()

## 🎮 Features

✅ **Real-time Multiplayer**
- Socket.IO para comunicación instant
- Rooms basadas en PIN (4 dígitos)
- Sync automático de game state

✅ **Progressive Web App**
- Instalable en móvil/desktop
- Funciona offline (Service Worker)
- Responsive design

✅ **Host Experience**
- Crear sala con PIN único
- Ver jugadores conectados en vivo
- Controlar flujo del juego (start/next)
- Ver resultados + leaderboard

✅ **Player Experience**
- Join con PIN + nickname
- UI de preguntas con 2-4 respuestas
- Contador de tiempo
- Leaderboard en vivo

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ & npm
- Backend kahooters-rt corriendo en `localhost:3001` (dev)

### Installation

```bash
# Clonar repo
git clone https://github.com/yourusername/kahooters-web.git
cd kahooters-web

# Instalar dependencias
npm install

# Crear .env.local (copiar de .env.example)
cp .env.example .env.local

# Dev
npm run dev

# Abrir http://localhost:3000
```

## 📚 Documentation

- **[DEVELOPMENT.md](./DEVELOPMENT.md)** - Arquitectura, estructura de carpetas, flujos
- **[docs/SOCKET_API.md](./docs/SOCKET_API.md)** - Especificación de eventos Socket.IO
- **[docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md)** - Deploy a Vercel + troubleshooting

## 🎯 Game Flow

```
┌─────────────────────────────────────────┐
│         Role Selection Screen           │
├─────────────────────────────────────────┤
│  🎬 Host a Game    │    🎮 Join a Game  │
└────────┬───────────────────────┬────────┘
         │                       │
    ┌────▼──────┐           ┌────▼──────┐
    │ Host Flow │           │Player Flow│
    └────┬──────┘           └────┬──────┘
         │                       │
    ┌────▼────────────┐    ┌────▼────────┐
    │ HOST LOBBY      │    │ JOIN FORM   │
    │ PIN: ABCD       │    │ PIN + Name  │
    │ 0/∞ players     │    └────┬────────┘
    │                 │         │
    └────┬────────────┘    ┌────▼────────────┐
         │ START           │ PLAYER LOBBY    │
         │                 │ Esperando start │
    ┌────▼────────┐       └────┬────────────┘
    │ QUESTION    │            │
    ├─────────────┤        ┌────▼────────┐
    │ Q: ...      │────────│ QUESTION    │
    │ Timer: 30s  │        │ Q: ...      │
    │ Respuestas  │        │ Timer: 30s  │
    └────┬────────┘        │ Respuestas  │
         │ TIMEOUT         │ (click)     │
    ┌────▼──────────┐      └────┬────────┘
    │ RESULTS       │           │
    │ Leaderboard   │      ┌────▼──────────┐
    │ [NEXT]        │      │ RESULTS       │
    └────┬──────────┘      │ Leaderboard   │
         │ NEXT            │ (wait)        │
         ├─ Preguntas left │               │
         │  → QUESTION     │               │
         └─ Última         │               │
            → FINAL   ◄────┴───────────────┘
         │
    ┌────▼────────┐
    │ FINAL (GG)  │
    │ Winner: ... │
    └─────────────┘
```

## 🏗️ Architecture

```
Frontend (Next.js)                Backend (Node + Socket.IO)
┌──────────────────┐               ┌────────────────────┐
│  React Components │ ──WebSocket──│ Socket.IO Rooms    │
│  (Host/Player)   │               │ (PIN = room)       │
│                  │               │                    │
│ GameContext      │               │ Quiz Logic         │
│ (global state)   │               │ Timer              │
│                  │               │ Scoring            │
│ Socket.IO Client │ ◄─Events────► │ Leaderboard        │
└──────────────────┘               └────────────────────┘
         │
         │ Deploy
         ▼
    ┌─────────────┐
    │   Vercel    │ (SSR + CDN)
    └─────────────┘
         ↕ HTTPS
    ┌─────────────┐
    │  Railway    │ (Backend realtime)
    └─────────────┘
```

## 📦 Project Structure

```
app/
├── layout.tsx          # Root layout + PWA meta
├── manifest.ts         # PWA manifest.json generator
├── page.tsx            # Home → GameContainer
└── globals.css

components/
├── Button.tsx
├── Card.tsx
├── Input.tsx
├── PWARegister.tsx     # SW registration
├── RoleSelector.tsx
├── JoinForm.tsx
├── HostLobby.tsx
├── PlayerLobby.tsx
├── QuestionDisplay.tsx
├── ResultsScreen.tsx
├── GameContainer.tsx
└── ErrorBoundary.tsx

lib/
├── socket.ts           # Socket.IO setup
├── gameContext.tsx     # Global game state
├── types.ts            # TypeScript interfaces
├── utils.ts            # Helper functions
└── demoQuiz.ts         # Sample questions

public/
├── sw.js               # Service Worker
├── icon-*.png          # PWA icons
└── manifest.json       # (generated)

docs/
├── SOCKET_API.md       # API specification
└── DEPLOYMENT.md       # Deployment guide
```

## 🔌 Socket.IO Events

### Host Events

```ts
// Crear sala
socket.emit('host:create-room', {}, (response) => {
  // { pin: "ABCD", roomId: "..." }
})

// Iniciar juego
socket.emit('host:start-game')

// Siguiente pregunta
socket.emit('host:next-question')
```

### Player Events

```ts
// Unirse
socket.emit('player:join', { pin: "ABCD", nickname: "Alice" })

// Responder
socket.emit('player:submit-answer', { answerId: "a" })
```

### Server Broadcasts

- `room:created` - Sala creada (host)
- `room:state` - Estado actualizado
- `question:show` - Nueva pregunta
- `question:results` - Resultados + ranking
- `game:final` - Fin del juego
- `error` - Error

Ver [docs/SOCKET_API.md](./docs/SOCKET_API.md) para detalles completos.

## 🧪 Testing

```bash
# Run tests
npm test

# Watch mode
npm test:watch

# Coverage
npm test:coverage
```

## 🚢 Deployment

### Vercel (Frontend)

```bash
# Manual
npm run build
vercel deploy --prod

# Auto: Push a GitHub → Vercel auto-deploys
```

### Railway (Backend)

Ver [kahooters-rt/DEPLOYMENT.md](../kahooters-rt/DEPLOYMENT.md)

**Checklist:**

1. Backend en Railway escuchando `0.0.0.0:$PORT`
2. Vercel env var: `NEXT_PUBLIC_RT_URL=https://...railway.app`
3. CORS configurado: permite dominio Vercel

Ver [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) para guía completa.

## 🛠️ Development

### Agregar nueva pantalla

1. Crear componente en `components/`
2. Actualizar `GameContainer.tsx` para renderizar
3. Agregar caso en `gameContext.tsx` si es necesario

### Cambiar Quiz

Reemplaza `demoQuiz.ts` o conecta a backend API.

### Debugging

```ts
// En navegador console
localStorage.debug = 'socket.io:*'
```

## 🔐 Security

- ✅ HTTPS en producción (Vercel)
- ✅ PIN de 4 dígitos (no es seguridad, es UX)
- ⚠️ TODO: Autenticación para quizzes privados
- ⚠️ TODO: Rate limiting en backend

## 📈 Performance

- Next.js 16 con App Router
- Tailwind CSS (purged)
- Code splitting automático
- Image optimization
- PWA cache strategy

Vercel Analytics integrado en dashboard.

## 🤝 Contributing

Ver [DEVELOPMENT.md](./DEVELOPMENT.md) para arquitectura.

## 📝 License

MIT

## 🔗 Links

- **Frontend**: https://github.com/kahooters-web
- **Backend**: https://github.com/kahooters-rt
- **Live**: https://kahooters-web.vercel.app
- **Docs**: [DEVELOPMENT.md](./DEVELOPMENT.md)

---

**Built with** ❤️ **using Next.js + Socket.IO**
