// docs/DEPLOYMENT.md

# Deployment Guide

## Pre-flight Checklist

### Local Testing

- [ ] `npm run dev` arranca sin errores
- [ ] Flujo Host: crear sala → muestra PIN
- [ ] Flujo Player: join con PIN → se conecta
- [ ] Preguntas se muestran correctamente
- [ ] Respuestas se registran
- [ ] Leaderboard se actualiza
- [ ] Timer cuenta hacia atrás

### Build & Production

- [ ] `npm run build` sin errores
- [ ] `npm run start` funciona localmente
- [ ] PWA instala en navegador
- [ ] Service Worker registra sin errores
- [ ] HTTPS en producción (Vercel lo proporciona)

## Deploy a Vercel

### 1. Push a GitHub

```bash
git add .
git commit -m "Initial Kahooters MVP"
git push origin main
```

### 2. Conectar en Vercel

1. Ir a [vercel.com](https://vercel.com)
2. "New Project" → Seleccionar repo
3. Framework: **Next.js** (detecta automáticamente)
4. Build Command: `next build`
5. Output: `.next`

### 3. Configurar Environment Variables

En Vercel → Project → Settings → Environment Variables:

```
NEXT_PUBLIC_RT_URL = https://kahooters-rt.up.railway.app
```

**Importante**: Variable debe empezar con `NEXT_PUBLIC_` para exponerse al cliente.

### 4. Deploy

Click "Deploy" → espera ~2 min

Vercel automáticamente:
- ✅ Corre `next build`
- ✅ Genera PWA manifest
- ✅ Optimiza assets
- ✅ Genera certificado SSL/TLS
- ✅ Distribuye en CDN global

### 5. Test en Producción

```
https://kahooters-web.vercel.app
```

- [ ] PWA instala
- [ ] Socket.IO conecta a Railway
- [ ] Flujo completo funciona

## Deploy Backend (kahooters-rt)

Ver [kahooters-rt/DEPLOYMENT.md](../kahooters-rt/DEPLOYMENT.md)

**IMPORTANTE**: Backend debe estar deployado ANTES de producción.

```
NEXT_PUBLIC_RT_URL debe apuntar a:
https://kahooters-rt-<app-id>.up.railway.app
```

## Monitoreo Post-Deploy

### Error Tracking

Instalar Sentry (optional):

```bash
npm install @sentry/nextjs
```

### Performance

- Vercel Analytics: Automático en dashboard
- Web Vitals: Monitorear en [vercel.com](https://vercel.com)

### Logs

```bash
# Ver logs en vivo
vercel logs --prod
```

## Troubleshooting

### Socket.IO no conecta en Prod

1. Verifica `NEXT_PUBLIC_RT_URL` en Vercel settings
2. Backend debe estar en Railway escuchando en `0.0.0.0:$PORT`
3. Verifica CORS en backend: `http://kahooters-web.vercel.app`

### PWA no instala

- Necesita HTTPS (✓ Vercel lo da)
- Icons en `public/` deben ser válidos
- `manifest.ts` debe generar válido

Verifica:

```bash
curl https://kahooters-web.vercel.app/manifest.json
```

### Build falla

Verifica logs en Vercel dashboard:

```bash
vercel logs --prod --tail
```

Common issues:
- Imports incorrectos
- TypeScript errors
- Missing env vars

## Rollback

Si algo falla:

```bash
# Vercel mantiene historial de deploys
# En dashboard: Deployments → Seleccionar anterior → "Promote to Production"
```

## Escalabilidad

### Próximos pasos

- [ ] Database para quizzes (Firebase/Supabase)
- [ ] Autenticación (NextAuth)
- [ ] Analytics (Vercel + custom)
- [ ] CDN para imágenes (Vercel CDN es automático)

## Scripts Útiles

```bash
# Verificar build local
npm run build
npm start

# Limpiar cache
rm -rf .next

# Ver tamaño bundle
npm run build -- --analyze

# Test en prod simulation
npm run lint
npm run test
```

---

Para más info: https://vercel.com/docs
