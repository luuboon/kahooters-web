# 🔍 DEBUG GUIDE - SI ALGO NO FUNCIONA

## 🚀 VERIFICAR CONEXIÓN BÁSICA

### 1. Servidor Frontend Corriendo
```bash
# Deberías ver:
▲ Next.js 16.0.10
- Local:         http://localhost:3000
✓ Ready in X.Xs
```

Si no:
```bash
cd /Users/luuboon/Documents/Codigo/SideProjects/kahooters-web
npm run dev
```

---

### 2. Servidor Backend Corriendo
```bash
curl http://localhost:3001/health
# Debería responder:
{"status":"ok","timestamp":"..."}
```

Si no:
```bash
cd /Users/luuboon/Documents/Codigo/SideProjects/kahooters-rt
npm run dev
```

---

## 🔧 DEBUGGING EN NAVEGADOR (F12)

### Abrir Console
Presiona: **F12** → Tab **Console**

### Verificar Socket.IO Conectado

En Console escribe:
```javascript
// Debería mostrar la URL
console.log(process.env.NEXT_PUBLIC_REALTIME_URL);
// http://localhost:3001
```

### Ver Logs Detallados

En Console:
```javascript
localStorage.debug = 'socket.io-client:*';
```

Luego recarga (F5) para ver logs detallados de Socket.IO.

---

## ❌ PROBLEMA: "❌ Desconectado"

### En navegador
**Síntoma:**
```
Estado: ❌ Desconectado
```

### Soluciones

#### 1. Verificar servidor backend
```bash
curl http://localhost:3001/health
```

Si dice "Connection refused":
```bash
cd kahooters-rt && npm run dev
```

#### 2. Verificar .env.local
```bash
cat .env.local
# Debe tener:
NEXT_PUBLIC_REALTIME_URL=http://localhost:3001
```

#### 3. Recarga el navegador
```
F5 (recarga)
```

#### 4. Verifica logs en console (F12)
```
Busca línea: "📡 Conectando a: http://localhost:3001"
```

---

## ❌ PROBLEMA: "Click en botón no hace nada"

### Síntoma
- Botón no está deshabilitado
- Al clickear, nada ocurre
- No hay error en console

### Soluciones

#### 1. Verificar `isConnected`
En Console:
```javascript
// Debería ser true
console.log('Conectado:', navigator.onLine);
```

#### 2. Abrir Console (F12) y ver logs
```
Si ves: "📡 Conectando..."
Significa que está intentando conectar
```

#### 3. Verificar que backend responde
```bash
# En nueva terminal
curl http://localhost:3001/health
```

#### 4. Ver si evento se emitió
En Console (F12), después de hacer click:
```
Busca mensajes de "Sala creada" o similar
```

---

## ❌ PROBLEMA: "Se redirige a /host/XXX pero sale 404"

### Síntoma
- Tras crear sala, redirige a URL pero ve "404"

### Soluciones

#### 1. Verificar que archivo existe
```bash
ls app/host/
# Debería tener:
create/page.tsx
[pin]/page.tsx
```

#### 2. Si no existe, crear:
```typescript
// app/host/[pin]/page.tsx
export default function HostLobbyPage() {
  // ...
}
```

#### 3. Recarga la página
```
F5
```

#### 4. Verifica logs del servidor
```
En terminal de npm run dev, busca:
✓ Compiled
```

---

## ❌ PROBLEMA: "El PIN no aparece"

### Síntoma
- Click "Crear Sala"
- Dice "Creando..."
- Después de esperar, nada pasa

### Soluciones

#### 1. Verificar que emit se envió
En Console (F12), después de click:
```
Busca: "Sala creada:" 
o error rojo
```

#### 2. Si ves error "Cannot read property 'emit'"
Significa que `socket` es null:
```javascript
// En Console
console.log('Socket:', socket); // undefined = problema
```

#### 3. Verificar que socket está conectado
```javascript
// En Console
console.log('Conectado:', isConnected);
```

#### 4. Ver logs del servidor
En terminal de `kahooters-rt`, deberías ver:
```
[Socket.IO] host:create-room recibido
```

Si no ves esto, el evento no llegó.

---

## ❌ PROBLEMA: "Player no puede unirse"

### Síntoma
- Ingresa PIN y nombre
- Click "Unirse"
- Sale "❌ Error: ..."

### Soluciones

#### 1. Verificar que PIN es correcto
```
Host creó PIN: ABCD
Player ingresa: abcd (lowercase)
```

El PIN se convierte a uppercase automáticamente, pero verifica.

#### 2. Verificar que host esté en /host/{PIN}
```
Host debe estar en: http://localhost:3000/host/ABCD
(no en /host/create)
```

#### 3. Ver error exacto en Console
En Console (F12), busca:
```
❌ Error: [mensaje exacto]
```

Cópialo y verifica qué dice.

#### 4. Verificar logs del servidor
En terminal de `kahooters-rt`, busca:
```
[Socket.IO] player:join recibido
```

---

## 🔍 COMANDO DEBUG ÚTILES

### Ver puerto 3000 está en uso
```bash
lsof -i :3000
# Si ves proceso, matar:
kill -9 <PID>
```

### Ver puerto 3001 está en uso
```bash
lsof -i :3001
# Si ves proceso, matar:
kill -9 <PID>
```

### Limpiar cache Next.js
```bash
rm -rf .next
npm run dev
```

### Reinstalar dependencias
```bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

---

## 📊 CHECKLIST DEBUGGING

```
[ ] npm run dev corriendo en kahooters-web
[ ] kahooters-rt corriendo en otra terminal
[ ] http://localhost:3000 accesible
[ ] http://localhost:3001/health responde
[ ] Console (F12) no tiene errores rojos
[ ] "✅ Conectado" aparece en página
[ ] Click botón emite evento (ver en Console)
[ ] Servidor recibe evento (ver en terminal)
[ ] Response llega de vuelta (ver en Console)
[ ] Página se redirige correctamente
[ ] Nueva página carga sin 404
```

---

## 🆘 ÚLTIMO RECURSO

Si nada funciona:

```bash
# 1. Matar todos los procesos
kill -9 $(lsof -t -i :3000)
kill -9 $(lsof -t -i :3001)

# 2. Limpiar cache
cd kahooters-web
rm -rf .next node_modules package-lock.json

# 3. Reinstalar
npm install --legacy-peer-deps
npm run dev

# 4. En otra terminal
cd kahooters-rt
npm run dev

# 5. Abrir navegador
http://localhost:3000/host/create
```

---

## 📞 INFORMACIÓN PARA REPORTAR BUG

Si tienes un bug, reúne:

1. **Screenshot o descripción** del problema
2. **Console log exacto** (F12 → Console)
3. **Servidor log exacto** (donde corre `npm run dev`)
4. **URL** donde ocurre
5. **Pasos** para reproducir

Ejemplo:
```
PROBLEMA: El PIN no aparece después de crear sala

STEPS:
1. Abre http://localhost:3000/host/create
2. Click "Crear Sala"
3. Espera 5 segundos
4. Nada ocurre

CONSOLE ERROR:
TypeError: Cannot read property 'emit' of null

SERVIDOR LOG:
[nada, sin mensajes]

ESPERADO:
PIN debería aparecer en 2-3 segundos
```

---

## ⚡ ESTADO ACTUAL (27 de Diciembre 2025)

```
✅ Backend: Corriendo en puerto 3001
✅ Frontend: Corriendo en puerto 3000
✅ Socket.IO: Conectado y funcionando
✅ Env vars: NEXT_PUBLIC_REALTIME_URL=http://localhost:3001
```

---

## 🎯 PRÓXIMO PASO INMEDIATO

1. Abre: http://localhost:3000/host/create
2. Presiona F12 para abrir Console
3. Verifica que dice "✅ Conectado"
4. Click "Crear Sala"
5. Busca en Console la línea: "✅ Sala creada: ABC123"

Si ves eso: **¡LA INTEGRACIÓN FUNCIONA! 🎉**

---

**¡Con esto deberías poder encontrar cualquier problema! 🔍**

Si persisten los issues, reporta con la información arriba.
