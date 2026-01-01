# 📋 RESUMEN DE CONEXIÓN

## 🎯 OBJETIVO
Conectar tu frontend Next.js con el servidor realtime para que funcione el juego.

---

## 🏗️ ARQUITECTURA

```
┌─────────────────────────────────────────────────┐
│            Tu Navegador (Browser)               │
│  http://localhost:3000                          │
│                                                 │
│  Next.js + React                                │
│  ├─ Host Page (create)                          │
│  └─ Player Page (join)                          │
└──────────────────┬──────────────────────────────┘
                   │ (Socket.IO)
                   │ WebSocket: ws://localhost:3001
                   ↓
┌─────────────────────────────────────────────────┐
│         Servidor Realtime (Node.js)             │
│         kahooters-rt                            │
│         http://localhost:3001                   │
│                                                 │
│  Express + Socket.IO                            │
│  ├─ room:create                                 │
│  ├─ player:join                                 │
│  ├─ question:show                               │
│  └─ answer:submit                               │
└─────────────────────────────────────────────────┘
```

---

## 🚀 ESTADO

```
✅ Servidor:    CORRIENDO (puerto 3001)
⏳ Frontend:    PARADO (necesita: npm install + npm run dev)
```

---

## ⚡ QUICK SETUP (3 MINUTOS)

### Terminal 1: Servidor
```bash
cd kahooters-rt
npm run dev
# ✅ Debería decir: "🚀 Servidor escuchando en: http://0.0.0.0:3001"
```

### Terminal 2: Frontend
```bash
cd kahooters-web
npm install socket.io-client     # ← IMPORTANTE
npm run dev                        # ← Esto inicia Next.js
# ✅ Debería decir: "Local: http://localhost:3000"
```

### Terminal 3: Abrir navegador
```
http://localhost:3000/host/create      ← Host
http://localhost:3000/player/join      ← Player
```

---

## 🔑 ARCHIVOS CREADOS PARA TI

```
kahooters-web/
├── hooks/
│   └── useSocket.ts              ← Hook para conectar Socket.IO
├── app/
│   ├── host/
│   │   └── create/
│   │       └── page.tsx          ← Página ejemplo: Host crea sala
│   └── player/
│       └── join/
│           └── page.tsx          ← Página ejemplo: Player se une
├── QUICK_START.md                ← Esta guía
└── SOCKET_SETUP.md               ← Guía detallada
```

**Cópialos o úsalos como referencia para tus componentes.**

---

## 🎮 CÓMO FUNCIONA

### Host
1. Abre: http://localhost:3000/host/create
2. Click: "Crear Sala"
3. Recibe: PIN (ej: 123456)
4. Luego: Inicia juego, pasa preguntas, etc

### Player
1. Abre: http://localhost:3000/player/join
2. Ingresa: PIN + nombre
3. Click: "Unirse"
4. Luego: Responde preguntas, ve leaderboard, etc

---

## 🔌 EVENTOS DISPONIBLES

| Evento | Quién | Función |
|--------|-------|---------|
| `room:create` | Host | Crear sala → recibe PIN |
| `player:join` | Player | Unirse → recibe confirmación |
| `host:start` | Host | Iniciar juego |
| `question:show` | Servidor | Envía pregunta (todos reciben) |
| `answer:submit` | Player | Envía respuesta |
| `question:results` | Servidor | Envía resultados (todos reciben) |
| `host:next` | Host | Siguiente pregunta |
| `game:final` | Servidor | Juego terminado (todos reciben) |

---

## ✅ CHECKLIST

```
[ ] npm install socket.io-client en kahooters-web
[ ] .env.local configurado: NEXT_PUBLIC_REALTIME_URL=http://localhost:3001
[ ] npm run dev en kahooters-web
[ ] Abrir: http://localhost:3000/host/create
[ ] Abrir: http://localhost:3000/player/join
[ ] Click crear en host
[ ] Ver PIN
[ ] Pegar PIN en player
[ ] Click unirse en player
[ ] Ver en console: "✅ Conectado"
[ ] Ver en console: sin errores rojo
```

---

## 🛠️ USO EN TUS COMPONENTES

**Hook:**
```typescript
import { useSocket } from '@/hooks/useSocket';

const MyComponent = () => {
  const { socket, isConnected } = useSocket();
  // Ahora puedes emitir y escuchar eventos
}
```

**Emitir evento:**
```typescript
socket.emit('room:create', { quizId: 'quiz-001' }, (response) => {
  console.log('PIN:', response.pin);
});
```

**Escuchar evento:**
```typescript
socket.on('question:show', (question) => {
  console.log('Pregunta:', question.text);
});
```

---

## 🐛 DEBUG

### Abrir Console
Presiona `F12` en el navegador → Tab "Console"

### Verificar Conexión
```javascript
// En Console, escribe:
console.log(typeof io) // Debería ser 'function'
```

### Ver Evento en Servidor
Mira los logs de kahooters-rt en Terminal 1

---

## 📞 SI ALGO NO FUNCIONA

1. **¿Ves "❌ Desconectado"?**
   → Revisa que kahooters-rt esté corriendo
   → Revisa .env.local

2. **¿No se emite evento?**
   → Verifica `isConnected` es true
   → Abre Console (F12) y mira errores

3. **¿Error CORS?**
   → Ya está configurado automáticamente
   → Si persiste, dime el error exacto

---

## 🎬 PRÓXIMOS PASOS

Después de probar conexión básica (crear/unirse):

1. **Mostrar pregunta** → Escuchar `question:show`
2. **Responder** → Emitir `answer:submit`
3. **Ver leaderboard** → Escuchar `question:results`
4. **Final del juego** → Escuchar `game:final`

---

## 📚 REFERENCIAS

- `SOCKET_SETUP.md` → Guía más detallada
- `INTEGRATION_GUIDE.md` (en kahooters-rt) → Ejemplos de código
- `ARCHITECTURE.md` (en kahooters-rt) → Cómo funciona todo

---

## 🎯 AHORA MISMO

Ejecuta esto en terminal:

```bash
cd /Users/luuboon/Documents/Codigo/SideProjects/kahooters-web
npm install socket.io-client
npm run dev
```

Luego abre en navegador:
```
http://localhost:3000/host/create
```

¡Y intenta crear una sala! 🎮

---

**¿Dudas? Pregunta cualquier cosa.** 👈
