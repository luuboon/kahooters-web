# 🚀 CONECTAR FRONTEND + REALTIME SERVER - PASO A PASO

## ✅ ESTADO ACTUAL

```
✅ kahooters-rt (servidor realtime)  → CORRIENDO en puerto 3001
⏳ kahooters-web (frontend Next.js)  → PARADO (necesita iniciar)
```

---

## 📋 CHECKLIST RÁPIDO

### ✅ YA HECHO
- [x] Servidor kahooters-rt corriendo en 3001
- [x] Hook `useSocket.ts` creado en `kahooters-web/hooks/`
- [x] Página ejemplo: `app/host/create/page.tsx`
- [x] Página ejemplo: `app/player/join/page.tsx`
- [x] Archivo guía: `SOCKET_SETUP.md`

### ⏳ FALTA HACER
- [ ] Instalar `socket.io-client` en kahooters-web
- [ ] Configurar `.env.local` en kahooters-web
- [ ] Iniciar `npm run dev` en kahooters-web
- [ ] Probar en navegador

---

## 🎯 PASOS CONCRETOS

### PASO 1: Instalar socket.io-client en kahooters-web

**En nueva terminal:**

```bash
cd /Users/luuboon/Documents/Codigo/SideProjects/kahooters-web
npm install socket.io-client
```

Espera a que termine ✅

---

### PASO 2: Verificar/Crear .env.local

**Abre o crea:**
```
/Users/luuboon/Documents/Codigo/SideProjects/kahooters-web/.env.local
```

**Contenido:**
```
NEXT_PUBLIC_REALTIME_URL=http://localhost:3001
```

Guarda el archivo ✅

---

### PASO 3: Iniciar Frontend

**En la terminal de kahooters-web:**

```bash
npm run dev
```

**Deberías ver algo como:**
```
▲ Next.js 15.1.0
- Local:        http://localhost:3000
- Environments: .env.local
```

✅ El frontend está corriendo en puerto 3000

---

### PASO 4: Prueba en Navegador

**Abre dos ventanas del navegador:**

**Ventana 1 - HOST (crear sala):**
```
http://localhost:3000/host/create
```

**Ventana 2 - PLAYER (unirse):**
```
http://localhost:3000/player/join
```

---

## 🎮 CÓMO PROBAR

### En Ventana 1 (Host)
1. Deberías ver: "✅ Conectado" (en verde)
2. Click en botón **"🚀 Crear Sala"**
3. Espera 2 segundos
4. Deberías ver un PIN (ej: **123456**)
5. **Copia el PIN**

### En Ventana 2 (Player)
1. Deberías ver: "✅ Conectado"
2. Pega el PIN en el campo
3. Escribe tu nombre (ej: "Juan")
4. Click en **"🎮 Unirse"**

Si todo funciona:
- ✅ Host ve: "Jugadores: 1"
- ✅ Player ve: "Te uniste a la sala"
- ✅ Console sin errores rojo

---

## 🔍 VERIFICAR QUE FUNCIONA

### Abrir Console del Navegador
Presiona: `F12` → Tab **"Console"**

Deberías ver:
```
✅ Conectado a servidor realtime
```

Si ves error rojo, dime qué dice exactamente.

---

## 🌐 ARQUITECTURA ACTUAL

```
NAVEGADOR (localhost:3000)
        ↓
    Next.js (kahooters-web)
        ↓
    Socket.IO Client (useSocket hook)
        ↓ (WebSocket)
    Express Server (0.0.0.0:3001)
        ↓
    Socket.IO Server (kahooters-rt)
```

---

## 📡 ¿QUÉ SUCEDE AL CONECTAR?

1. **Frontend carga** → Hook `useSocket` se ejecuta
2. **Se conecta a** `http://localhost:3001`
3. **Servidor recibe** la conexión
4. **Se emiten eventos** (room:create, player:join, etc)
5. **Se reciben eventos** (question:show, question:results, etc)

---

## 🚨 SI NO FUNCIONA

### Problema: "❌ Desconectado"

**Revisa:**
1. ¿Kahooters-rt está corriendo? → Verifica Terminal 1
2. ¿Puerto 3001 está libre? → `curl http://localhost:3001/health`
3. ¿CORS está configurado? → Debería estar OK automáticamente

### Problema: "Error de conexión"

**En Console (F12):**
- Si ves error rojo → dime el texto completo
- Probablemente es .env.local no configurado

### Problema: Botones no funcionan

**Verifica:**
1. ¿Dice "✅ Conectado"?
2. ¿Si no, revisa .env.local?
3. Recarga la página (F5)

---

## 📝 ARCHIVOS YA CREADOS

| Archivo | Propósito |
|---------|----------|
| `hooks/useSocket.ts` | Hook para conectar Socket.IO |
| `app/host/create/page.tsx` | Página: Host crea sala |
| `app/player/join/page.tsx` | Página: Player se une |
| `SOCKET_SETUP.md` | Guía detallada |

**Úsalos como referencia para tus componentes reales.**

---

## ✨ SIGUIENTES PASOS (Después de probar conexión)

Una vez que la conexión funcione:

1. **Pantalla de Pregunta** - Escuchar `question:show`
2. **Responder** - Emitir `answer:submit`
3. **Leaderboard** - Escuchar `question:results`
4. **Final** - Escuchar `game:final`

Ver `INTEGRATION_GUIDE.md` en kahooters-rt para ejemplos.

---

## 🎯 AHORA MISMO

Haz esto:

```bash
# Terminal 2 (kahooters-web)
cd /Users/luuboon/Documents/Codigo/SideProjects/kahooters-web
npm install socket.io-client
npm run dev
```

Luego abre:
- http://localhost:3000/host/create
- http://localhost:3000/player/join

¡Intenta crear y unirte a una sala! 🎮

---

¿Tienes dudas o errores? **Cuéntame exactamente qué ves en console (F12).**
