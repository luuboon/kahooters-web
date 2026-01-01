# 🔗 CÓMO CONECTAR kahooters-web CON kahooters-rt

## 🚀 PASO 1: Verificar que ambos proyectos estén corriendo

### Terminal 1 (Servidor Realtime)
```bash
cd /Users/luuboon/Documents/Codigo/SideProjects/kahooters-rt
npm run dev
# ✅ Deberías ver: "🚀 Servidor escuchando en: http://0.0.0.0:3001"
```

### Terminal 2 (Frontend Next.js)
```bash
cd /Users/luuboon/Documents/Codigo/SideProjects/kahooters-web
npm install socket.io-client   # Si no lo tienes
npm run dev
# ✅ Deberías ver: "▲ Next.js http://localhost:3000"
```

---

## 🔧 PASO 2: Configurar Variables de Entorno

En tu proyecto `kahooters-web`, crear o actualizar `.env.local`:

```bash
# .env.local
NEXT_PUBLIC_REALTIME_URL=http://localhost:3001
```

**Notas:**
- `NEXT_PUBLIC_` hace que sea accesible en el navegador
- Usa `http://localhost:3001` en desarrollo
- En production, cambiar a tu URL de Railway

---

## 📂 PASO 3: Copiar Hook useSocket

Ya creé este archivo para ti:
```
kahooters-web/hooks/useSocket.ts
```

Este hook:
- Conecta automáticamente a Socket.IO
- Maneja reconexiones automáticas
- Emite/escucha eventos

---

## 🎮 PASO 4: Usar en tus Componentes

### Host - Crear Sala

```typescript
import { useSocket } from '@/hooks/useSocket';

export default function CreatePage() {
  const { socket, isConnected } = useSocket();

  const handleCreate = () => {
    socket.emit('room:create', { quizId: 'quiz-001' }, (response) => {
      if (response.success) {
        console.log('PIN:', response.pin);
      }
    });
  };

  return (
    <button onClick={handleCreate} disabled={!isConnected}>
      Crear Sala
    </button>
  );
}
```

### Player - Unirse a Sala

```typescript
import { useSocket } from '@/hooks/useSocket';

export default function JoinPage() {
  const { socket, isConnected } = useSocket();

  const handleJoin = () => {
    socket.emit(
      'player:join',
      { pin: '123456', nickname: 'Juan' },
      (response) => {
        if (response.success) {
          console.log('Te uniste!');
        }
      }
    );
  };

  return (
    <button onClick={handleJoin} disabled={!isConnected}>
      Unirse
    </button>
  );
}
```

---

## 📡 EVENTOS DISPONIBLES

### Host Emite
```javascript
socket.emit('room:create', { quizId }, callback);
socket.emit('host:start', { pin }, callback);
socket.emit('host:next', { pin }, callback);
```

### Player Emite
```javascript
socket.emit('player:join', { pin, nickname }, callback);
socket.emit('answer:submit', { pin, choiceIndex }, callback);
```

### Todos Escuchan
```javascript
socket.on('room:state', (state) => { /* actualización */ });
socket.on('question:show', (question) => { /* nueva pregunta */ });
socket.on('question:results', (results) => { /* resultados */ });
socket.on('game:final', (data) => { /* juego terminado */ });
```

---

## 🧪 PRUEBA RÁPIDA

### 1. Abre en navegador

```
Host:   http://localhost:3000/host/create
Player: http://localhost:3000/player/join
```

### 2. Host crea sala
- Click en "Crear Sala"
- Copia el PIN (ej: 123456)

### 3. Player se une
- Pega el PIN
- Ingresa tu nombre
- Click "Unirse"

### 4. Host inicia
- Click "Iniciar"
- ¡Debería aparecer la pregunta!

---

## ✅ CHECKLIST

- [ ] `npm run dev` en kahooters-rt
- [ ] `npm run dev` en kahooters-web
- [ ] `.env.local` tiene `NEXT_PUBLIC_REALTIME_URL`
- [ ] `socket.io-client` instalado
- [ ] Hook `useSocket.ts` en `hooks/`
- [ ] Páginas crean/unen salas
- [ ] Console sin errores
- [ ] Eventos Socket.IO se emiten y reciben

---

## 🐛 TROUBLESHOOTING

### ❌ "No conectado al servidor"
**Solución:**
- Asegúrate que `npm run dev` está corriendo en kahooters-rt
- Revisa que puerto 3001 está libre
- Intenta: `curl http://localhost:3001/health`

### ❌ "CORS error"
**Solución:**
- El servidor ya tiene CORS configurado para `localhost:3000`
- Si cambias puertos, edita `WEB_ORIGIN` en kahooters-rt/.env

### ❌ "socket.io-client no encontrado"
**Solución:**
```bash
cd kahooters-web
npm install socket.io-client
```

### ❌ "Los eventos no se emiten"
**Solución:**
- Verifica que `isConnected` es `true` antes de emitir
- Revisa console del navegador (F12 → Console)
- Revisa logs del servidor

---

## 📝 EJEMPLO COMPLETO

Ver las páginas de ejemplo que ya creé:
- `kahooters-web/app/host/create/page.tsx` - Crear sala
- `kahooters-web/app/player/join/page.tsx` - Unirse

Cópialas o úsalas como referencia para tus componentes.

---

## 🎬 SIGUIENTE PASO

Una vez que los eventos funcionen:
1. Agrega pantalla de pregunta (escuchar `question:show`)
2. Agrega botones de respuesta (emitir `answer:submit`)
3. Agrega leaderboard (escuchar `question:results`)
4. Agrega pantalla final (escuchar `game:final`)

---

**¿Necesitas ayuda con algún paso?** Pregunta cualquier cosa 👉
