# 🎮 KAHOOTERS - GUÍA RÁPIDA DE ACCESO

## 🚀 AHORA MISMO

### Terminal 1: Verificar que kahooters-rt corre
```
Debe mostrar: "🚀 Servidor escuchando en: http://0.0.0.0:3001"
```

### Terminal 2: Frontend corriendo
```
Debe mostrar: "▲ Next.js ... http://localhost:3000"
```

---

## 🌐 ABRE EN NAVEGADOR

### HOST (Crear Sala) 🎬
```
http://localhost:3000/host/create
```
→ Click "Crear Sala" → Copia PIN

### PLAYER (Unirse) 🎮
```
http://localhost:3000/player/join
```
→ Pega PIN + Nombre → Click "Unirse"

---

## ✅ VERIFICA EN CONSOLE (F12)

Debe ver:
```
✅ Conectado a servidor realtime
```

Sin errores rojo.

---

## 📁 GUÍAS DISPONIBLES

| Archivo | Para qué |
|---------|----------|
| **START_HERE.md** | 👈 COMIENZA AQUÍ (2 min) |
| CONNECTION_GUIDE.md | Guía completa (10 min) |
| SETUP_COMPLETE.md | Resumen técnico (5 min) |
| INTEGRATION_SUMMARY.md | Detalles implementación (15 min) |

---

## 🔥 SI NO FUNCIONA

### ❌ "Desconectado"
```bash
curl http://localhost:3001/health
# Si no responde, reinicia kahooters-rt
cd kahooters-rt && npm run dev
```

### ❌ Error rojo en Console
→ Lee exactamente qué dice
→ Si es CORS: revisar WEB_ORIGIN en kahooters-rt/.env

### ❌ No aparece PIN
→ Verifica logs de kahooters-rt
→ Recarga página (F5)

---

## 🎯 PRÓXIMOS PASOS

1. ✅ Verifica conexión (crear + unirse)
2. → Implementa lobbies
3. → Implementa preguntas
4. → Implementa respuestas
5. → Implementa resultados
6. → Implementa final

---

## 📚 EVENTOS SOCKET.IO

```javascript
// Host
socket.emit('room:create', { quizId: 'q1' }, (res) => {
  console.log('PIN:', res.pin);
});

// Player
socket.emit('player:join', { pin: '123456', nickname: 'Juan' }, (res) => {
  console.log('Unido!');
});
```

---

## 💡 MÁS DETALLES

→ Lee `START_HERE.md` para guía visual completa

---

**¡Prueba ahora! 🎮**

Frontend: http://localhost:3000/host/create

Backend: Debe estar corriendo en otra terminal
