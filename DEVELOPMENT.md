# Kahooters Web (PWA)

Real-time multiplayer quiz game built with Next.js as a Progressive Web App.

## Arquitectura

```
kahooters-web (Next.js PWA)
    ↓ WebSocket (Socket.IO)
    ↓
kahooters-rt (Node + Socket.IO)
```

## Setup

### 1. Instalar dependencias

```bash
npm install
```

### 2. Variables de entorno

Crea `.env.local`:

```env
NEXT_PUBLIC_RT_URL=http://localhost:3001  # Dev
# NEXT_PUBLIC_RT_URL=https://tu-servicio.up.railway.app  # Prod
```

### 3. Ejecutar en desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

## Estructura de Carpetas

```
app/
  ├── layout.tsx          # Root layout con PWA meta
  ├── manifest.ts         # PWA manifest.json
  ├── page.tsx            # Home (GameContainer)
  └── globals.css         # Tailwind + global styles

components/
  ├── Button.tsx          # Componente reutilizable
  ├── Card.tsx
  ├── Input.tsx
  ├── PWARegister.tsx     # Service Worker registration
  ├── RoleSelector.tsx    # Host / Player selector
  ├── JoinForm.tsx        # Player join screen
  ├── HostLobby.tsx       # Host waiting for players
  ├── PlayerLobby.tsx     # Player waiting for start
  ├── QuestionDisplay.tsx # Question + answers UI
  ├── ResultsScreen.tsx   # Leaderboard + results
  └── GameContainer.tsx   # Orquestador de flujos

lib/
  ├── socket.ts           # Socket.IO config
  ├── gameContext.tsx     # React Context + state
  ├── types.ts            # TypeScript types
  └── demoQuiz.ts         # Quiz de ejemplo

hooks/
  └── useRoomSync.ts      # Hook para sincronizar room

public/
  ├── icon-192.png        # PWA icon
  ├── icon-512.png
  ├── sw.js               # Service Worker
  └── manifest.webmanifest# PWA manifest (si Next.js lo genera)
```

## Flujo de Juego

### Host

1. **RoleSelector** → Click "Host a Game"
2. **HostLobby** → Muestra PIN y lista de jugadores
3. **Click "Start Game"** → Emite `host:start-game`
4. **QuestionDisplay** → Espera respuestas
5. **ResultsScreen** → Leaderboard + "Next Question"
6. Repite 4-5 hasta final
7. **ResultsScreen** (Final) → "Finish"

### Player

1. **RoleSelector** → Click "Join a Game"
2. **JoinForm** → Ingresa PIN + nickname
3. **PlayerLobby** → Espera que host inicie
4. **QuestionDisplay** → Selecciona respuesta (bloqueada tras contestar)
5. **ResultsScreen** → Ve leaderboard
6. Repite 4-5 hasta final

## Componentes Clave

### `GameProvider` (`lib/gameContext.tsx`)

Context global con state:
- `role`: 'host' | 'player' | null
- `state`: 'idle' | 'lobby' | 'question' | 'results' | 'final'
- `room`: Datos de la sala (PIN, players, quiz)
- `currentPlayer`: Datos del jugador actual
- `isConnected`: Socket.IO conectado

Actions:
- `joinAsHost()`: Emite `host:create-room`
- `joinAsPlayer(pin, nickname)`: Emite `player:join`
- `startGame()`: Emite `host:start-game`
- `nextQuestion()`: Emite `host:next-question`
- `submitAnswer(answerId)`: Emite `player:submit-answer`
- `disconnect()`: Cierra conexión

### `Socket.IO Events`

**Recibidos:**
- `room:created` → Se crea sala (host)
- `room:state` → Actualización de estado
- `question:show` → Nueva pregunta visible
- `question:results` → Resultados + leaderboard
- `game:final` → Fin del juego
- `error` → Error de conexión

**Emitidos:**
- `host:create-room` → Host crea sala
- `player:join` → Player se une
- `host:start-game` → Host inicia
- `host:next-question` → Host next
- `player:submit-answer` → Player responde

## PWA Features

✅ **Instalable**
- Manifest + icons
- Start URL

✅ **Offline-first**
- Service Worker con cache strategy
- Network-first para APIs
- Cache-first para statics

✅ **Responsive**
- Mobile-first design
- Viewport optimization

## Deploy en Vercel

1. Push a GitHub
2. Conecta repo en [Vercel](https://vercel.com)
3. Configura `NEXT_PUBLIC_RT_URL` → Railway URL
4. Deploy

**Importante**: Vercel NO puede servir WebSocket, por eso `kahooters-rt` va en Railway.

## Testing Local

### Host Flow

```
1. Abre http://localhost:3000
2. Click "Host a Game"
3. Copia PIN
4. Otro navegador: Click "Join a Game", pega PIN + nickname
5. Confirm "Start Game" en host
6. Selecciona respuesta en player
7. Confirma "Next Question" en host
8. Repite hasta final
```

## Siguientes Pasos

### MVP Completo

- [ ] Integrar con kahooters-rt (Node + Socket.IO)
- [ ] Quiz selector (no solo demo)
- [ ] Reconnection logic mejorada
- [ ] Sonidos + animations
- [ ] Leaderboard global (DB)

### Production

- [ ] Error boundary components
- [ ] Logging + monitoring
- [ ] Performance: Code splitting, SSR
- [ ] Testing: Jest + Cypress
- [ ] CI/CD: GitHub Actions

## Troubleshooting

### Socket.IO no conecta

- Verifica `NEXT_PUBLIC_RT_URL` en `.env.local`
- Asegúrate que kahooters-rt escucha en `0.0.0.0:PORT`
- Check CORS: `io.set('transports', ['websocket', 'polling'])`

### PWA no instala

- Necesita HTTPS en producción (Vercel lo da)
- Icons en `public/` deben ser validos
- Service Worker debe registrarse sin errores

## Scripts

```bash
npm run dev      # Desarrollo local
npm run build    # Build production
npm run start    # Ejecutar build
npm run lint     # ESLint check
```

---

Built with ❤️ using Next.js + Socket.IO
