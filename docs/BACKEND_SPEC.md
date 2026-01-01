// docs/BACKEND_SPEC.md

# Backend (kahooters-rt) Specification

Este documento describe lo que necesita el backend Node.js para que kahooters-web funcione.

## Requisitos Técnicos

- **Node.js** 18+
- **Socket.IO** 4.x
- **Express** (o similar para HTTP)
- Escuchar en `0.0.0.0:$PORT` (Railway requirement)

## Room Structure

```ts
{
  pin: "ABCD",                    // 4-char unique code
  hostId: "socket-id-host",       // Host socket ID
  state: "lobby" | "question" | "results" | "final",
  currentQuestionIndex: 0,        // Índice pregunta actual
  currentQuestion: Question,      // Pregunta actual
  players: {
    "socket-id-p1": {
      id: "socket-id-p1",
      nickname: "Alice",
      score: 50,
      answered: false,
      selectedAnswerId: undefined,
      socketId: "socket-id-p1"
    },
    ...
  },
  quiz: [Question, ...],          // Todas las preguntas
  leaderboard: [Player, ...],     // Ordenado por score
  timers: {
    questionTimer: NodeJS.Timeout | null,
    resultTimer: NodeJS.Timeout | null
  }
}

Question {
  id: string,
  text: string,
  answers: [
    { id: "a", text: "Option 1", color?: string },
    ...
  ],
  timeLimit: number,              // segundos
  correctAnswerId: string
}
```

## Socket.IO Events

### Host Events (Recibir)

#### `host:create-room`

```ts
socket.on('host:create-room', (callback) => {
  // 1. Generar PIN único (4 dígitos)
  // 2. Crear room structure
  // 3. Socket se une al room: socket.join(pin)
  // 4. Callback: { pin: "ABCD", roomId: uuid }
  
  callback({
    pin: "ABCD",
    roomId: "uuid"
  })
})
```

#### `host:start-game`

```ts
socket.on('host:start-game', () => {
  // 1. Validar que socket es host de la room
  // 2. Cambiar state → "question"
  // 3. Mostrar pregunta 0
  // 4. Broadcast: io.to(pin).emit('question:show', question)
  // 5. Timer: 30s → cerrar respuestas
})
```

#### `host:next-question`

```ts
socket.on('host:next-question', () => {
  // 1. currentQuestionIndex++
  // 2. Si hay más preguntas:
  //    - State → "question"
  //    - Emit: 'question:show'
  // 3. Si es última:
  //    - State → "final"
  //    - Emit: 'game:final' + leaderboard
})
```

### Player Events (Recibir)

#### `player:join`

```ts
socket.on('player:join', ({ pin, nickname }, callback) => {
  // 1. Validar PIN existe
  // 2. Validar nickname no es duplicado
  // 3. Validar state !== "final" (juego no terminó)
  // 4. Socket se une: socket.join(pin)
  // 5. Agregar a room.players
  // 6. Callback: { success: true }
  // 7. Broadcast: io.to(pin).emit('player:joined', { player })
  // 8. Emit al jugador: 'room:state' con estado actual
  
  callback({
    success: true,
    player: { id: socket.id, nickname, score: 0 }
  })
  
  io.to(pin).emit('room:state', room)
})
```

#### `player:submit-answer`

```ts
socket.on('player:submit-answer', ({ answerId }) => {
  // 1. Validar que estamos en state "question"
  // 2. Actualizar player: selectedAnswerId = answerId, answered = true
  // 3. Broadcast: io.to(pin).emit('player:answered', { playerId, answerId })
  
  // 4. Si TODOS han respondido o timeout:
  //    - Calcular score (timeRemaining)
  //    - Actualizar leaderboard
  //    - State → "results"
  //    - Emit: 'question:results' { correctAnswerId, leaderboard }
  //    - Auto-transition a "question" después 3-5s (si no es última)
})
```

### Server Broadcasts (Enviar)

#### `room:state`

Enviado cuando algo cambia en la room.

```ts
io.to(pin).emit('room:state', {
  pin,
  hostId,
  state,
  currentQuestionIndex,
  currentQuestion,
  players: [...],
  leaderboard: [...]
})
```

#### `question:show`

Cuando host inicia o va a siguiente pregunta.

```ts
io.to(pin).emit('question:show', {
  id,
  text,
  answers: [{ id, text, color }],
  timeLimit: 30,
  correctAnswerId // NO enviar al cliente!
})
```

#### `question:results`

Después que termina el tiempo o todos responden.

```ts
io.to(pin).emit('question:results', {
  correctAnswerId,
  players: [...], // con score actualizado
  leaderboard: [...] // ordenado
})
```

#### `game:final`

Cuando termina el juego.

```ts
io.to(pin).emit('game:final', {
  leaderboard: [...]
})
```

#### `player:joined`

Cuando un nuevo player se une (para host).

```ts
io.to(pin).emit('player:joined', {
  player: { id, nickname, score }
})
```

### Error Events

```ts
socket.emit('error', {
  message: "Invalid PIN",
  code: "PIN_NOT_FOUND"
})
```

**Common codes:**
- `PIN_NOT_FOUND` - PIN no existe
- `NICKNAME_TAKEN` - Nickname duplicado
- `GAME_STARTED` - No puedes unirte (juego ya comenzó)
- `GAME_OVER` - Juego terminó
- `NOT_HOST` - Solo host puede hacer esto

## Scoring

```ts
// Basado en tiempo restante
function calculateScore(timeRemaining: number, timeLimit: number): number {
  const ratio = timeRemaining / timeLimit
  return Math.max(0, Math.round(ratio * 100)) // 0-100 pts por pregunta
}
```

## State Machine

```
LOBBY
  │ (host:start-game)
  ├─→ QUESTION
       │ (timeout o todos respondieron)
       ├─→ RESULTS
            │ (host:next-question)
            ├─ Si hay preguntas → QUESTION
            └─ Si es última → FINAL
       │ (finaliza automático en 3-5s)
       
FINAL
  └─ Juego terminó
```

## Cleanup

```ts
// Cuando un jugador se desconecta
socket.on('disconnect', () => {
  // 1. Remover de room.players
  // 2. Si es host → cerrar room (o elegir nuevo host)
  // 3. Broadcast: room:state actualizado
})

// Cuando host se desconecta
socket.on('disconnect', () => {
  // 1. Si es host:
  //    - Opción A: Cerrar room para todos
  //    - Opción B: Elegir nuevo host
})
```

## Session Persistence (Opcional)

```ts
// Reconexión: si socket reconecta
socket.on('reconnect', () => {
  // Emit: 'room:state' para recuperar estado
})
```

## Ejemplos de Implementación

### Express + Socket.IO básico

```ts
import express from 'express'
import { createServer } from 'http'
import { Server } from 'socket.io'

const app = express()
const httpServer = createServer(app)
const io = new Server(httpServer, {
  cors: {
    origin: "https://kahooters-web.vercel.app",
    methods: ["GET", "POST"]
  }
})

const PORT = process.env.PORT || 3001

httpServer.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on port ${PORT}`)
})
```

### Crear Room

```ts
const rooms = new Map()

io.on('connection', (socket) => {
  socket.on('host:create-room', (callback) => {
    const pin = generatePin()
    rooms.set(pin, {
      pin,
      hostId: socket.id,
      state: 'lobby',
      players: {},
      quiz: DEMO_QUIZ,
      // ...
    })
    
    socket.join(pin)
    callback({ pin, roomId: pin })
  })
})

function generatePin() {
  return Math.random().toString(36).substr(2, 4).toUpperCase()
}
```

## Testing

```bash
# Verifica Socket.IO conecta
curl -X GET http://localhost:3001/socket.io/

# Verifica CORS
curl -H "Origin: https://kahooters-web.vercel.app" \
     -H "Access-Control-Request-Method: GET" \
     http://localhost:3001
```

---

Implementar esto permitirá que kahooters-web funcione correctamente.
