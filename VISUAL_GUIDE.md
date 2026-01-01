# 📸 GUÍA VISUAL - QUÉ DEBERÍAS VER

---

## 🎯 TEST 1: HOST CREA SALA

### Paso 1: Abre navegador
```
URL: http://localhost:3000/host/create
```

### Paso 2: Debería ver esto
```
┌─────────────────────────────┐
│  🎮 Crear Sala de Kahooters │
│                             │
│  Estado: ✅ Conectado       │
│                             │
│ [🚀 Crear Sala]             │
│ (botón azul, habilitado)    │
└─────────────────────────────┘
```

**✅ OK SI:** Ves "Conectado" en verde

**❌ ERROR SI:**
- Ves "Desconectado" en rojo → Backend no está corriendo
- Botón está gris → No está conectado
- Error en Console (F12) → Ver logs

### Paso 3: Click en botón
```
Status cambia a: "Creando..."
Botón se deshabilita
```

### Paso 4: Después de 1-2 segundos
```
┌─────────────────────────────┐
│  🎮 Crear Sala de Kahooters │
│                             │
│  PIN: A1B2C3                │
│  (PIN de 6 caracteres)      │
│                             │
│ [Copiar PIN]                │
└─────────────────────────────┘

Se redirige automáticamente a:
http://localhost:3000/host/A1B2C3
```

**✅ OK SI:**
- PIN aparece después de 1-2 segundos
- URL cambia a /host/{PIN}
- Console (F12) muestra: "✅ Sala creada: A1B2C3"

**❌ ERROR SI:**
- Nada ocurre después de click
- Error en Console
- Página redirige a 404

---

## 🎯 TEST 2: HOST LOBBY

### Después de crear sala
```
URL: http://localhost:3000/host/A1B2C3
```

### Debería ver esto
```
┌──────────────────────────────┐
│        🎮 HOST LOBBY         │
│                              │
│   PIN: A1B2C3 (copiar)       │
│   Jugadores: 1               │
│                              │
│   👤 Yo (Host)               │
│                              │
│  [Esperar jugadores...]      │
│  [🚀 Iniciar Juego]          │
│  (botón deshabilitado)       │
└──────────────────────────────┘
```

**✅ OK SI:**
- PIN visible en pantalla
- "Jugadores: 1" mostrado
- Botón "Iniciar Juego" existe pero deshabilitado
- Espera a que players se unan

---

## 👥 TEST 3: PLAYER SE UNE

### En otra ventana/tab
```
URL: http://localhost:3000/player/join
```

### Debería ver esto
```
┌──────────────────────────────┐
│     👥 Únete a una Sala      │
│                              │
│  Estado: ✅ Conectado        │
│                              │
│  [PIN:          ]            │
│  (campo para ingresar PIN)   │
│                              │
│  [Nombre:       ]            │
│  (campo para nombre)         │
│                              │
│  [🎮 Unirse]                 │
│  (botón deshabilitado)       │
└──────────────────────────────┘
```

**✅ OK SI:** Ves "Conectado" en verde

### Paso 2: Llena campos
```
PIN: A1B2C3 (del host)
Nombre: Juan
```

### Paso 3: Click "Unirse"
```
┌──────────────────────────────┐
│     👥 Únete a una Sala      │
│                              │
│  [Uniéndose...]              │
│  (esperando respuesta)       │
└──────────────────────────────┘
```

Se redirige a:
```
http://localhost:3000/player/A1B2C3
```

---

## 🎯 TEST 4: PLAYER LOBBY

### Después de unirse
```
URL: http://localhost:3000/player/A1B2C3
```

### Debería ver esto
```
┌──────────────────────────────┐
│     🎮 PLAYER LOBBY          │
│                              │
│  PIN: A1B2C3                 │
│  Jugadores: 2                │
│                              │
│  👤 Yo (Juan)                │
│  👤 Otro (Host)              │
│                              │
│  ⏳ Esperando que Host       │
│     inicie el juego...       │
└──────────────────────────────┘
```

**✅ OK SI:**
- Ves tu nombre en lista
- Ves al Host en lista
- "Jugadores: 2" mostrado
- Mensaje de espera visible

### Verificar sincronización
**En ventana del HOST:**
```
Deberías ver:
👤 Juan agregado a la lista
Jugadores: 2 (en lugar de 1)
```

**✅ EXCELENTE:** HOST y PLAYER están sincronizados

---

## 🔴 ERRORES COMUNES Y CÓMO VERLOS

### Error 1: "Desconectado" en cualquier página
```
Causa: Backend no está corriendo
Solución:
  1. Abre nueva terminal
  2. cd kahooters-rt && npm run dev
  3. Recarga página (F5)
```

### Error 2: Botón no responde
```
Causa: No conectado, o socket es null
Verificar:
  1. F12 → Console
  2. Busca: "Conectado a servidor realtime"
  3. Busca: Si ves "TypeError: Cannot read..."
  4. Revisa .env.local tiene NEXT_PUBLIC_REALTIME_URL
```

### Error 3: 404 en /host/{PIN}
```
Causa: Archivo [pin]/page.tsx no existe
Verificar:
  1. Archivo debe existir
  2. Recarga página F5
  3. Revisa npm run dev en otra terminal
```

### Error 4: PIN aparece pero no redirige
```
Causa: next/navigation no funciona
Verificar:
  1. Es cliente component ('use client' en top)
  2. Recarga página
  3. Ver Console para errores
```

---

## 📋 CONSOLE LOGS ESPERADOS

### Al abrir página
```javascript
📡 Conectando a: http://localhost:3001
✅ Conectado a servidor realtime: socket-id-1234
```

### Al crear sala (HOST)
```javascript
✅ Sala creada: A1B2C3
(mostrará PIN)
(redirigiendo a /host/A1B2C3...)
```

### Al unirse (PLAYER)
```javascript
✅ Te uniste a la sala: A1B2C3
(datos recibidos)
(redirigiendo a /player/A1B2C3...)
```

### En Host Lobby
```javascript
👥 Jugador se unió: Juan
🔄 Estado de sala actualizado: { pin, players: [...], ... }
```

---

## ✅ CHECKLIST DE VALIDACIÓN

```
ANTES DE PROBAR:
[ ] Terminal 1: kahooters-rt npm run dev (puerto 3001)
[ ] Terminal 2: kahooters-web npm run dev (puerto 3000)
[ ] Ambas muestran "Ready" o "Listening"

DURANTE PRUEBA HOST:
[ ] Página carga sin errores
[ ] Ves "✅ Conectado"
[ ] Click botón funciona
[ ] PIN aparece después de 1-2 seg
[ ] URL cambia a /host/{PIN}
[ ] Console muestra "✅ Sala creada"

DURANTE PRUEBA PLAYER:
[ ] Página carga sin errores
[ ] Ves "✅ Conectado"
[ ] Puedes ingresar PIN y nombre
[ ] Click botón funciona
[ ] URL cambia a /player/{PIN}
[ ] Console muestra "✅ Te uniste"

VERIFICACIÓN SINCRONIZACIÓN:
[ ] Host muestra "Jugadores: 2"
[ ] Host muestra nombre del player
[ ] Player muestra "Jugadores: 2"
[ ] Player muestra nombre del host
[ ] Sin errores rojos en F12
```

---

## 🎬 GRABACIÓN MENTAL

```
1. Abre Host       → "Conectado" ✅
2. Click botón     → PIN aparece ✅
3. Copia PIN       → A1B2C3 ✅
4. Abre Player     → "Conectado" ✅
5. Pega PIN        → A1B2C3 ✅
6. Ingresa nombre  → Juan ✅
7. Click unirse    → Redirige ✅
8. Player lobby    → Espera Host ✅
9. Host lobby      → Ve Juan! ✅
10. Ambos en sync → 2 Jugadores ✅
```

**Si todo esto funciona sin errores: ¡INTEGRACIÓN COMPLETADA!** 🎉

---

## 📱 RESPONSIVE CHECK

Las páginas deben verse bien en:
- Desktop (1920x1080)
- Tablet (768x1024)
- Mobile (375x667)

Puedes usar:
```
F12 → Toggle device toolbar (Ctrl+Shift+M)
→ Seleccionar dispositivo
```

---

## 🎨 VISUAL ESPERADO

### Antes de arreglos (NO DEBERÍAS VER)
```
❌ Evento room:create
❌ response.success
❌ 404 en /host/{PIN}
❌ "Desconectado" siempre
```

### Después de arreglos (DEBERÍAS VER)
```
✅ Evento host:create-room
✅ response.pin
✅ /host/{PIN} funciona
✅ "Conectado" en verde
✅ Sincronización en tiempo real
```

---

## 🏁 META

**Si logras ver:**
1. PIN creado y mostrado
2. Player puede unirse con PIN
3. Host ve nuevo player en lista
4. Sin errores rojos en Console

**Entonces:** ✅ **LA INTEGRACIÓN FUNCIONA PERFECTAMENTE**

---

**Probado:** 27 de Diciembre 2025  
**Versión:** Socket.IO 4.8.1 + Next.js 16.0.10  
**Status:** Ready for manual testing
