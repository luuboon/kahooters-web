// QUICKSTART.md

# 🚀 Kahooters Web - Quick Start

## 1️⃣ Instalar & Correr

```bash
cd kahooters-web
npm install
npm run dev
```

Abre **http://localhost:3000**

## 2️⃣ Pre-requisitos

- **Backend (kahooters-rt)** debe estar corriendo en `localhost:3001`
  - Si no: actualiza `.env.local` con tu URL

## 3️⃣ Testing Flujo Completo

### Ventana 1: Host

1. Click **"🎬 Host a Game"**
2. Anota el PIN que aparece
3. Click **"▶ Start Game"** (cuando tenga players)

### Ventana 2: Player

1. Click **"🎮 Join a Game"**
2. Pega el PIN
3. Ingresa tu nickname
4. Selecciona respuesta cuando aparezca pregunta
5. Espera resultados

### Repeat

- Host: Click "➡️ Next Question"
- Repite hasta final

## 🏗️ Estructura Clave

```
lib/
  ├── socket.ts           ← Conexión Socket.IO
  ├── gameContext.tsx     ← Estado global (Context)
  └── types.ts            ← Types compartidos

components/
  ├── GameContainer.tsx   ← Orquestador (main)
  ├── RoleSelector.tsx    ← Host/Player selector
  ├── HostLobby.tsx       ← Host waiting
  ├── JoinForm.tsx        ← Player join
  └── QuestionDisplay.tsx ← Pregunta UI

app/
  ├── page.tsx            ← Home wrapper
  └── manifest.ts         ← PWA manifest
```

## 📡 Cómo Funciona Socket.IO

```
Browser (Client)                 Node Backend
┌─────────────────┐             ┌──────────────┐
│ GameContainer   │ ──emit──→   │ Socket.IO    │
│ (GameContext)   │             │ Room: PIN    │
│                 │ ←──on────   │ Broadcasts   │
└─────────────────┘             └──────────────┘

Events principales:
- player:join          → Backend recibe
- host:create-room     → Backend crea room
- question:show        → Backend broadcast
- player:submit-answer → Backend recibe respuesta
```

## 🔧 Desarrollo: Agregar Feature

### 1. Nueva Pantalla

```tsx
// components/NewScreen.tsx
'use client'

import { useGame } from '@/lib/gameContext'

export default function NewScreen() {
  const { state, room } = useGame()
  
  return <div>...</div>
}
```

### 2. Agregar al GameContainer

```tsx
if (state === 'new_state') {
  return <NewScreen />
}
```

### 3. Trigger desde Context

```tsx
// En gameContext.tsx
const myAction = useCallback(() => {
  socket.emit('my:event', {}, (response) => {
    // handle
  })
}, [socket])
```

## 🧪 Testing

```bash
npm test              # Run tests
npm test:watch       # Watch mode
npm test:coverage    # Coverage report
```

## 🚢 Deploy

### Vercel (Frontend)

```bash
# Opción 1: CLI
npm install -g vercel
vercel

# Opción 2: GitHub auto-deploy
# Push a GitHub → auto-deploy en Vercel
```

**Env vars en Vercel:**
```
NEXT_PUBLIC_RT_URL=https://tu-backend.railway.app
```

### Railway (Backend)

Consulta [kahooters-rt](../kahooters-rt)

## 🐛 Debugging

### Socket.IO Debug

```ts
// Console (F12)
localStorage.debug = 'socket.io:*'
// Reload página
```

### Redux DevTools (si usas)

[Instalar extensión](https://github.com/reduxjs/redux-devtools)

## 📚 Docs

- **[DEVELOPMENT.md](./DEVELOPMENT.md)** - Arquitectura
- **[docs/SOCKET_API.md](./docs/SOCKET_API.md)** - API Socket.IO
- **[docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md)** - Deploy
- **[README_PROD.md](./README_PROD.md)** - Full README

## ❓ FAQs

### Q: Socket.IO no conecta
A: Verifica:
1. Backend corre en localhost:3001
2. `.env.local` tiene `NEXT_PUBLIC_RT_URL=http://localhost:3001`

### Q: Pin no válido
A: Pin debe ser 4 caracteres (A-Z, 0-9)

### Q: PWA no instala
A: Necesita HTTPS en producción

## 🎯 Next Steps

- [ ] Conectar Backend kahooters-rt
- [ ] Agregar DB para quizzes
- [ ] Deploy a Vercel + Railway
- [ ] Agregar sonidos/animaciones
- [ ] Leaderboard global

---

¡Listo para jugar! 🎮
