# 🎮 KAHOOTERS-WEB + KAHOOTERS-RT - LISTO PARA PROBAR

## ✅ ESTADO: TODO CORRIENDO

```
✅ Frontend:     http://localhost:3000  (Next.js)
✅ Backend:      http://localhost:3001  (Socket.IO Server)
✅ Conectados:   Automáticamente vía Socket.IO
```

---

## 🚀 ACCESO RÁPIDO

### 1. HOST - Crear Sala
Abre en navegador:
```
http://localhost:3000/host/create
```

Deberías ver:
- ✅ "Estado: Conectado" (verde)
- Botón "Crear Sala"

Intenta:
1. Click en "Crear Sala"
2. Espera a que aparezca un PIN
3. **Copia el PIN** (ej: 123456)

### 2. PLAYER - Unirse a Sala
En otra ventana del navegador:
```
http://localhost:3000/player/join
```

Deberías ver:
- ✅ "Estado: Conectado" (verde)
- Campo para PIN
- Campo para nombre

Intenta:
1. **Pega el PIN** que copiaste del Host
2. Escribe tu nombre (ej: "Juan")
3. Click en "Unirse"

### 3. Verifica en Console (F12)
Deberías ver algo como:
```
📡 Conectando a: http://localhost:3001
✅ Conectado a servidor realtime: socket-xxxxx
```

Sin errores rojo.

---

## 📁 ARCHIVOS IMPORTANTES

| Archivo | Qué hace |
|---------|----------|
| `.env.local` | Configura URL de servidor: `NEXT_PUBLIC_REALTIME_URL=http://localhost:3001` |
| `hooks/useSocket.ts` | Hook que conecta Socket.IO automáticamente |
| `app/host/create/page.tsx` | Página para Host crear sala |
| `app/player/join/page.tsx` | Página para Player unirse |
| `CONNECTION_GUIDE.md` | Guía detallada de setup |
| `SETUP_COMPLETE.md` | Resumen técnico completo |

---

## 🔧 SI NO FUNCIONA

### ❌ Dice "Desconectado"
```bash
# Verifica que kahooters-rt está corriendo
curl http://localhost:3001/health

# Si no, en otra terminal:
cd /Users/luuboon/Documents/Codigo/SideProjects/kahooters-rt
npm run dev
```

### ❌ Console muestra error
Dime exactamente qué dice el error en Console (F12)

### ❌ No aparece el PIN después de crear
- Kahooters-rt está corriendo? → Verifica arriba
- Revisa Console (F12) para ver error exacto
- Recarga la página (F5)

---

## 📝 PRÓXIMOS PASOS (Después de confirmar conexión)

Una vez que puedas crear sala y unirte:

1. **Implementar pantallas de lobby**
2. **Implementar pantalla de pregunta**
3. **Implementar respuestas**
4. **Implementar leaderboard**
5. **Implementar pantalla final**

Ver `docs/SOCKET_API.md` para eventos exactos.

---

## 🎯 RESUMEN ARQUITECTURA

```
NAVEGADOR
  ├─ /host/create         → Crea sala
  └─ /player/join         → Se une a sala
        ↓ Socket.IO (ws://)
    SERVIDOR
      ├─ room:create      → Genera PIN
      ├─ player:join      → Agrega jugador
      ├─ question:show    → Envía pregunta
      ├─ answer:submit    → Registra respuesta
      └─ question:results → Envía resultados
```

---

## 💡 RECUERDA

- **Host URL:** http://localhost:3000/host/create
- **Player URL:** http://localhost:3000/player/join
- **Debug Console:** F12
- **Logs servidor:** Terminal donde corre kahooters-rt
- **Logs cliente:** Console del navegador (F12)

---

¡**Abre el navegador y prueba! 🎮**

Cualquier duda, revisa `CONNECTION_GUIDE.md` o `SETUP_COMPLETE.md`.
