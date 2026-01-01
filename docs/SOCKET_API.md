// docs/SOCKET_API.md

# Socket.IO API Specification

## Overview

Kahooters usa Socket.IO para comunicación realtime entre Next.js (web) y Node.js (backend).

**PIN como room**: `socket.join(pin)` → todos en ese PIN reciben broadcasts

## Server URL

Definida en `NEXT_PUBLIC_RT_URL`:
- **Dev**: `http://localhost:3001`
- **Prod**: `https://kahooters-rt.up.railway.app`

## Events

### Host → Server

#### `host:create-room`

Crea una nueva sala.

```ts
socket.emit('host:create-room', {}, (response) => {
  // response: { pin: string, roomId: string }
  // o: { error: string }
})
```

#### `host:start-game`

Inicia el juego (transición: lobby → question).

```ts
socket.emit('host:start-game')
```

#### `host:next-question`

Avanza a siguiente pregunta o finaliza si es última.

```ts
socket.emit('host:next-question')
```

### Player → Server

#### `player:join`

Se une a una sala existente.

```ts
socket.emit(
  'player:join',
  { pin: string, nickname: string },
  (response) => {
    // response: { player: Player, room: Room }
    // o: { error: string }
  }
)
```

#### `player:submit-answer`

Envía respuesta a pregunta actual.

```ts
socket.emit('player:submit-answer', {
  answerId: string
})
```

### Server → Client (Broadcasts)

#### `room:created`

Emitido al host cuando se crea la sala.

```ts
socket.on('room:created', (data) => {
  console.log('PIN:', data.pin) // e.g., "ABCD"
})
```

#### `room:state`

Actualización de estado de la sala.

```ts
socket.on('room:state', (room: Room) => {
  // room.pin, room.players[], room.state, etc.
})
```

**Emitido a**: Todos en la sala (host + players)

#### `question:show`

Nueva pregunta visible.

```ts
socket.on('question:show', (question: Question) => {
  // { id, text, answers[], timeLimit, correctAnswerId }
})
```

**Emitido a**: Todos en la sala

**Timing**: Cuando host clickea "Start Game" o "Next Question"

#### `question:results`

Resultados de la pregunta (correcta + leaderboard).

```ts
socket.on('question:results', (data) => {
  // {
  //   correctAnswerId: string,
  //   players: Player[], // con score actualizado
  //   leaderboard: Player[] // ordenado por score
  // }
})
```

**Emitido a**: Todos en la sala

**Timing**: 3-5 segundos después de `question:show` (cuando se cierra respuesta)

#### `game:final`

Fin del juego.

```ts
socket.on('game:final', (data) => {
  // { leaderboard: Player[] }
})
```

**Emitido a**: Todos en la sala

#### `player:joined`

Notifica que un jugador se unió (para host).

```ts
socket.on('player:joined', (data) => {
  // { player: Player }
})
```

**Emitido a**: Host (posiblemente otros players)

#### `player:answered`

Notifica que un jugador respondió.

```ts
socket.on('player:answered', (data) => {
  // { playerId: string, answerId: string }
})
```

**Emitido a**: Host + host puede ver en tiempo real

### Server → Client (Errors)

#### `error`

Error genérico.

```ts
socket.on('error', (data) => {
  // { message: string, code: string }
  // codes: 'PIN_NOT_FOUND', 'NICKNAME_TAKEN', 'GAME_STARTED', etc.
})
```

## Room State Machine

```
┌─────────┐
│  LOBBY  │ (host espera players, players esperan start)
└─────┬───┘
      │ host:start-game
      ↓
┌─────────────┐
│  QUESTION   │ (countdown, players responden)
└─────┬───────┘
      │ (timeout o todos respondieron)
      ↓
┌─────────────┐
│  RESULTS    │ (muestra leaderboard)
└─────┬───────┘
      │ host:next-question
      ├─ si hay preguntas → QUESTION
      └─ si es última → FINAL
      ↓
┌─────────┐
│  FINAL  │ (game over)
└─────────┘
```

## Room Structure

```ts
{
  pin: "ABCD",
  hostId: "socket-id-xyz",
  state: "question",
  currentQuestionIndex: 0,
  currentQuestion: { ... },
  players: [
    { id: "p1", nickname: "Alice", score: 50, answered: true, selectedAnswerId: "a" },
    { id: "p2", nickname: "Bob", score: 0, answered: false },
  ],
  quiz: [ /* todas las preguntas */ ],
  leaderboard: [ /* ordenado por score */ ]
}
```

## Error Handling

### PIN Not Found

```ts
socket.on('error', (data) => {
  if (data.code === 'PIN_NOT_FOUND') {
    // Mostrar "Invalid PIN"
  }
})
```

### Nickname Taken

```ts
socket.on('error', (data) => {
  if (data.code === 'NICKNAME_TAKEN') {
    // Mostrar "Nickname already in use"
  }
})
```

### Room Already Started

```ts
socket.on('error', (data) => {
  if (data.code === 'GAME_STARTED') {
    // No se puede unir, juego ya comenzó
  }
})
```

## Reconnection

Si el cliente pierde conexión:

1. Socket.IO intenta reconectarse automáticamente
2. Si se reconecta exitosamente, enviamos `player:rejoin` para recuperar estado
3. Si falla después de N intentos, mostrar error

```ts
socket.on('reconnect_failed', () => {
  // Mostrar "Connection lost, please refresh"
})
```

## Testing

### Herramientas

- **Socket.IO Debug**: `localStorage.debug = 'socket.io:*'`
- **DevTools**: F12 → Network → WS (WebSocket)

### Ejemplo en Dev

```bash
# Terminal 1: Backend
cd kahooters-rt
npm run dev  # escucha en :3001

# Terminal 2: Frontend
cd kahooters-web
npm run dev  # escucha en :3000

# Browser: localhost:3000
```

---

Para más detalles, ver `kahooters-rt` documentation.
