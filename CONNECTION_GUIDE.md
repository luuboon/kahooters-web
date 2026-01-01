# 🚀 CONEXIÓN FRONTEND + REALTIME SERVER

## ✅ ESTADO ACTUAL

```
✅ kahooters-rt (servidor realtime)  → CORRIENDO en puerto 3001
⏳ kahooters-web (frontend Next.js)  → LISTO PARA INICIAR
```

---

## 📋 SETUP RÁPIDO (5 MINUTOS)

### Terminal 1: Verificar que kahooters-rt está corriendo

```bash
# Debería estar en otra terminal ya activo
# Si no, en una terminal nueva:
cd /Users/luuboon/Documents/Codigo/SideProjects/kahooters-rt
npm run dev
# ✅ Debería ver: "🚀 Servidor escuchando en: http://0.0.0.0:3001"
```

### Terminal 2: Instalar dependencias y iniciar Frontend

```bash
cd /Users/luuboon/Documents/Codigo/SideProjects/kahooters-web

# Instalar socket.io-client
npm install socket.io-client

# Iniciar Next.js
npm run dev

# ✅ Debería ver: "▲ Next.js ... http://localhost:3000"
```

---

## 🎮 PROBAR EN NAVEGADOR

### Ventana 1: HOST (Crear Sala)
```
http://localhost:3000/host/create
```

### Ventana 2: PLAYER (Unirse)
```
http://localhost:3000/player/join
```

---

## 🔄 FLUJO DE PRUEBA

### ✅ PASO 1: Verificar Conexión

En ambas ventanas deberías ver:
```
Estado: ✅ Conectado
```

Si ves ❌ Desconectado:
- Verifica que kahooters-rt está corriendo en terminal 1
- Revisa que .env.local tiene: `NEXT_PUBLIC_REALTIME_URL=http://localhost:3001`
- Recarga la página (F5)

---

### ✅ PASO 2: Host Crea Sala

En **http://localhost:3000/host/create**:
1. Click en botón **"🚀 Crear Sala"**
2. Espera 2 segundos
3. Debería ver un **PIN** (ej: `123456`)
4. **Copia el PIN**

Si ves error:
- Abre Console (F12) y mira el error exacto
- Asegúrate que kahooters-rt está corriendo

---

### ✅ PASO 3: Player Se Une

En **http://localhost:3000/player/join**:
1. Pega el PIN que copiaste
2. Escribe tu nombre (ej: "Juan")
3. Click en **"🎮 Unirse"**

Si todo funciona:
- ✅ Player ve: "Redirecting to /player/PIN"
- ✅ Host ve: Actualización de sala

---

## 📡 VERIFICAR EN CONSOLE

Presiona **F12** → Tab **Console**

Deberías ver:
```
📡 Conectando a: http://localhost:3001
✅ Conectado a servidor realtime: socket-id-xxxxx
```

Si ves error rojo:
- Cópialo y verifica qué dice
- Probablemente es problema con .env.local o puerto

---

## 📁 ARCHIVOS CLAVE

| Archivo | Propósito |
|---------|----------|
| `.env.local` | Configuración de URL del servidor |
| `hooks/useSocket.ts` | Hook para conectar Socket.IO |
| `app/host/create/page.tsx` | Página: Host crea sala |
| `app/player/join/page.tsx` | Página: Player se une |

---

## 🔧 TROUBLESHOOTING

### ❌ "❌ Desconectado" en el navegador

```bash
# Verifica que kahooters-rt está corriendo
curl http://localhost:3001/health
# Debería responder (o al menos conectar)
```

### ❌ Error CORS

El servidor ya está configurado. Si persiste:
- En kahooters-rt, verifica `.env`: `WEB_ORIGIN=http://localhost:3000`
- Reinicia el servidor

### ❌ "socket.io-client no encontrado"

```bash
cd kahooters-web
npm install socket.io-client
```

### ❌ No ve el PIN después de crear

- Verifica que kahooters-rt está corriendo
- Revisa logs de kahooters-rt en terminal 1
- En Console (F12) busca errores

---

## 📝 PRÓXIMOS PASOS

Una vez que créas sala y jugador se une:

1. **Crear página de lobby** - Mostrar jugadores esperando
2. **Crear página de pregunta** - Escuchar `question:show`
3. **Crear respuestas** - Emitir `answer:submit`
4. **Crear leaderboard** - Escuchar `question:results`
5. **Pantalla final** - Escuchar `game:final`

Ver documentación en `docs/SOCKET_API.md` para eventos exactos.

---

## 🎯 CHECKLIST

```
[ ] kahooters-rt corriendo (Terminal 1)
[ ] npm install socket.io-client en kahooters-web
[ ] npm run dev en kahooters-web (Terminal 2)
[ ] .env.local configurado
[ ] Abierto http://localhost:3000/host/create
[ ] Abierto http://localhost:3000/player/join
[ ] Console muestra "✅ Conectado"
[ ] Host crea sala y ve PIN
[ ] Player ingresa PIN y se une
[ ] Sin errores rojo en Console (F12)
```

---

## 💡 TIPS

- Abre Console (F12) mientras testeas para ver logs
- Si algo no funciona, recarga la página (F5)
- Los logs del servidor están en Terminal 1 (kahooters-rt)
- Los logs del cliente están en Console del navegador (F12)

---

**¿Dudas?** Revisa `docs/SOCKET_SETUP.md` para más detalles.
