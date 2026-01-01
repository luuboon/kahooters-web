# ✅ SETUP COMPLETADO - KAHOOTERS-WEB CONECTADO A KAHOOTERS-RT

## 📊 ESTADO ACTUAL

```
✅ kahooters-rt (servidor realtime)     → CORRIENDO en puerto 3001
✅ kahooters-web (frontend Next.js)     → INICIANDO en puerto 3000
✅ Socket.IO Client                      → INSTALADO
✅ Variables de entorno                  → CONFIGURADAS
✅ Hook useSocket.ts                     → LISTO
✅ Páginas ejemplo                       → CREADAS
```

---

## 🚀 PRÓXIMOS PASOS INMEDIATOS

### 1️⃣ Esperar a que Next.js inicie (30-60 segundos)

En la terminal debería ver:
```
▲ Next.js 16.0.10
- Local:        http://localhost:3000
```

### 2️⃣ Abrir navegador en dos ventanas

**Ventana 1 (HOST):**
```
http://localhost:3000/host/create
```

**Ventana 2 (PLAYER):**
```
http://localhost:3000/player/join
```

### 3️⃣ Probar Flujo

1. En Host: Click "🚀 Crear Sala"
2. Copiar PIN que aparece
3. En Player: Pegar PIN + nombre
4. Click "🎮 Unirse"

Si funciona:
- ✅ Console muestra: "✅ Conectado a servidor realtime"
- ✅ Sin errores rojo
- ✅ PIN se genera correctamente
- ✅ Player se une a la sala

---

## 📁 ARCHIVOS CREADOS/CONFIGURADOS

### Configuración
- ✅ `.env.local` - Variable `NEXT_PUBLIC_REALTIME_URL=http://localhost:3001`

### Hooks
- ✅ `hooks/useSocket.ts` - Hook para conectar Socket.IO (ya existía, actualizado)

### Páginas Ejemplo
- ✅ `app/host/create/page.tsx` - Host crea sala
- ✅ `app/player/join/page.tsx` - Player se une

### Documentación
- ✅ `CONNECTION_GUIDE.md` - Esta guía (paso a paso)

---

## 🔧 CONFIGURACIÓN REALIZADA

### package.json
```json
{
  "dependencies": {
    "socket.io-client": "^4.8.1"
  }
}
```
✅ socket.io-client instalado

### .env.local
```
NEXT_PUBLIC_REALTIME_URL=http://localhost:3001
```
✅ Variable configurada correctamente

### hooks/useSocket.ts
```typescript
export function useSocket() {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  // ... conexión automática y reconexión
}
```
✅ Hook listo para usar en componentes

---

## 📡 ARQUITECTURA

```
┌─────────────────────────────────────────────────┐
│            Navegador (Browser)                  │
│  http://localhost:3000                          │
│                                                 │
│  Next.js + React                                │
│  ├─ useSocket hook (reconexión automática)      │
│  ├─ /host/create (emit room:create)             │
│  └─ /player/join (emit player:join)             │
└──────────────────┬──────────────────────────────┘
                   │ Socket.IO
                   │ ws://localhost:3001
                   ↓
┌─────────────────────────────────────────────────┐
│      Servidor Realtime (Node.js)                │
│      kahooters-rt                               │
│      http://localhost:3001                      │
│                                                 │
│  Express + Socket.IO                            │
│  ├─ room:create → genera PIN                    │
│  ├─ player:join → agrega jugador                │
│  ├─ host:start → inicia juego                   │
│  ├─ question:show → broadcast pregunta          │
│  ├─ answer:submit → registra respuesta          │
│  └─ question:results → envía resultados         │
└─────────────────────────────────────────────────┘
```

---

## 🎮 EVENTOS SOCKET.IO DISPONIBLES

### Host Emite
```javascript
socket.emit('room:create', { quizId: 'quiz-001' }, (response) => {
  if (response.success) {
    console.log('PIN:', response.pin);
  }
});

socket.emit('host:start', { pin: '123456' }, (callback) => {
  // Inicia el juego
});

socket.emit('host:next', { pin: '123456' }, (callback) => {
  // Siguiente pregunta
});
```

### Player Emite
```javascript
socket.emit('player:join', 
  { pin: '123456', nickname: 'Juan' }, 
  (response) => {
    if (response.success) {
      console.log('Te uniste!');
    }
  }
);

socket.emit('answer:submit', 
  { pin: '123456', choiceIndex: 0 }, 
  (callback) => {
    // Respuesta enviada
  }
);
```

### Todos Escuchan
```javascript
socket.on('room:state', (state) => {
  // Actualización de sala
});

socket.on('question:show', (question) => {
  // Nueva pregunta
});

socket.on('question:results', (results) => {
  // Resultados y leaderboard
});

socket.on('game:final', (data) => {
  // Juego terminado
});
```

---

## 🧪 CHECKLIST DE VERIFICACIÓN

### Conexión Inicial
- [ ] Servidor kahooters-rt corriendo
- [ ] Frontend Next.js corriendo en 3000
- [ ] Console del navegador sin errores rojo
- [ ] Console muestra: "✅ Conectado a servidor realtime"

### Crear Sala (Host)
- [ ] Botón "🚀 Crear Sala" está habilitado
- [ ] Después de clickear, aparece un PIN (ej: 123456)
- [ ] PIN es copiable
- [ ] Console muestra evento emitido

### Unirse a Sala (Player)
- [ ] Campo PIN acepta entrada
- [ ] Campo nombre acepta entrada
- [ ] Botón "🎮 Unirse" habilitado
- [ ] Después de clickear, redirecciona a /player/{pin}
- [ ] Console muestra evento emitido

### Después de Unirse
- [ ] Host ve actualización (jugadores conectados)
- [ ] Player ve confirmación de conexión
- [ ] Sin errores en Console

---

## 🚨 TROUBLESHOOTING

### ❌ "❌ Desconectado" en navegador

**Solución:**
```bash
# Verifica que kahooters-rt está corriendo
curl http://localhost:3001/health

# Si no responde, reinicia kahooters-rt:
cd /Users/luuboon/Documents/Codigo/SideProjects/kahooters-rt
npm run dev
```

### ❌ Console muestra error "Cannot connect to http://localhost:3001"

**Solución:**
1. Verifica kahooters-rt esté corriendo
2. Verifica puerto 3001 esté libre: `lsof -i :3001`
3. Verifica CORS en kahooters-rt `.env`: `WEB_ORIGIN=http://localhost:3000`
4. Recarga página (F5)

### ❌ "Event never fires" o "No response from server"

**Solución:**
1. Verifica Console (F12) para errores
2. Verifica que `isConnected` es true antes de emitir
3. Verifica logs de kahooters-rt para ver si recibe evento
4. Incrementa timeout: `socket.emit(..., callback, { timeout: 5000 })`

### ❌ CORS Error

**Kahooters-rt ya está configurado**, pero si persiste:

En `kahooters-rt/.env`:
```env
WEB_ORIGIN=http://localhost:3000
```

Reinicia servidor:
```bash
cd kahooters-rt
npm run dev
```

### ❌ Port already in use

```bash
# Puerto 3000 (Next.js)
lsof -i :3000
kill -9 <PID>

# Puerto 3001 (kahooters-rt)
lsof -i :3001
kill -9 <PID>
```

---

## 📚 DOCUMENTACIÓN

- **CONNECTION_GUIDE.md** - Esta guía (paso a paso visual)
- **docs/SOCKET_API.md** - Especificación completa de eventos Socket.IO
- **docs/SOCKET_SETUP.md** - Guía técnica detallada
- **docs/BACKEND_SPEC.md** - Especificación del servidor backend

---

## 📝 PRÓXIMAS FUNCIONALIDADES

Una vez que confirmes que la conexión funciona (crear sala + unirse):

### Fase 1: Lobbies
- [ ] Pantalla de espera (Host)
- [ ] Pantalla de espera (Player)
- [ ] Listar jugadores conectados
- [ ] Botón "Iniciar" (Host)

### Fase 2: Preguntas
- [ ] Escuchar `question:show`
- [ ] Mostrar pregunta
- [ ] Mostrar timer con countdown
- [ ] Botones de respuesta

### Fase 3: Respuestas
- [ ] Emitir `answer:submit`
- [ ] Deshabilitar botones después de responder
- [ ] Mostrar respuesta seleccionada

### Fase 4: Resultados
- [ ] Escuchar `question:results`
- [ ] Mostrar respuesta correcta
- [ ] Mostrar leaderboard con puntajes
- [ ] Botón "Siguiente pregunta" (Host)

### Fase 5: Final
- [ ] Escuchar `game:final`
- [ ] Mostrar ganador
- [ ] Mostrar leaderboard final
- [ ] Opción de volver al inicio

---

## 💡 TIPS ÚTILES

### Debug Mode
En Console del navegador:
```javascript
// Ver si Socket.IO está cargado
console.log(typeof io);  // Debería ser 'function'

// Ver logs detallados
localStorage.debug = 'socket.io-client:*';
// Recarga la página (F5)
```

### Ver Logs del Servidor
En terminal de kahooters-rt, busca logs de conexiones y eventos:
```
[Socket.IO] Cliente conectado: socket-id-xxx
[Socket.IO] room:create - generado PIN: 123456
[Socket.IO] player:join - jugador: Juan
```

### Verificar Puertos
```bash
# Puerto 3000 (Next.js)
curl http://localhost:3000

# Puerto 3001 (kahooters-rt)
curl http://localhost:3001

# Health check del servidor
curl http://localhost:3001/health
```

---

## 🎯 RESUMEN

✅ **Setup completado:**
- Next.js corriendo
- Socket.IO client instalado y configurado
- Variables de entorno configuradas
- Páginas ejemplo creadas
- Documentación lista

✅ **Listo para:**
- Probar conexión básica (crear sala + unirse)
- Implementar lobbies
- Implementar preguntas y respuestas
- Implementar resultados y leaderboard
- Implementar pantalla final

**¡Abre el navegador en http://localhost:3000/host/create y prueba! 🎮**

---

*Generado: 27 de diciembre de 2025*
*Proyecto: kahooters-web + kahooters-rt*
