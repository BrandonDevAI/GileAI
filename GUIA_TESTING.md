# Guía de Testing - Sistema de Monedas GileAI

## ✅ Checklist de Pruebas

### 1. Usuario Anónimo (Sin Login)

#### Test 1.1: Primera Visita
- [ ] Abrir la app en modo incógnito
- [ ] Verificar que muestra 5 monedas 🪙
- [ ] Generar primera frase → Debe ser GRATIS (no consume moneda)
- [ ] Verificar que sigue mostrando 5 monedas

#### Test 1.2: Consumo de Monedas
- [ ] Generar 2da frase → Debe consumir 1 moneda (quedan 4)
- [ ] Generar 3ra frase → Debe consumir 1 moneda (quedan 3)
- [ ] Generar 4ta frase → Debe consumir 1 moneda (quedan 2)
- [ ] Verificar que muestra advertencia "⚠️ Te quedan 2 monedas"
- [ ] Generar 5ta frase → Debe consumir 1 moneda (queda 1)
- [ ] Generar 6ta frase → Debe consumir 1 moneda (quedan 0)

#### Test 1.3: Sin Monedas (Anónimo)
- [ ] Intentar generar otra frase
- [ ] Debe mostrar botón "¡Inicia sesión y obtén más monedas! 🪙"
- [ ] Click en el botón → Debe abrir modal de login
- [ ] Verificar que el modal muestra opciones: Google, Apple, TikTok

#### Test 1.4: Persistencia (Mismo Navegador)
- [ ] Recargar la página (F5)
- [ ] Verificar que mantiene 0 monedas
- [ ] Cerrar y abrir el navegador
- [ ] Verificar que mantiene 0 monedas (localStorage persiste)

#### Test 1.5: Nuevo Dispositivo/Navegador
- [ ] Abrir en otro navegador o modo incógnito
- [ ] Verificar que muestra 5 monedas nuevas
- [ ] Es una sesión completamente nueva

---

### 2. Usuario Nuevo (Primer Login)

#### Test 2.1: Registro con Google
- [ ] Click en "Iniciar sesión"
- [ ] Seleccionar "Continuar con Google"
- [ ] Completar autenticación de Google
- [ ] Verificar que redirige a /app
- [ ] Verificar que muestra 5 monedas 🪙
- [ ] Verificar que muestra avatar del usuario (imagen redonda)
- [ ] Verificar que muestra nombre del usuario
- [ ] Verificar que muestra botón de logout (icono)

#### Test 2.2: Datos en Supabase
- [ ] Abrir Supabase Dashboard
- [ ] Ir a tabla `User`
- [ ] Verificar que existe el nuevo usuario con:
  - `name`: Nombre de Google
  - `email`: Email de Google
  - `coins`: 5
  - `isPremium`: false
  - `provider`: 'clerk'
  - `providerId`: ID de Clerk

#### Test 2.3: Consumo de Monedas (Usuario Registrado)
- [ ] Generar 1ra frase → GRATIS (no consume)
- [ ] Generar 2da frase → Consume 1 moneda (quedan 4)
- [ ] Generar 3ra frase → Consume 1 moneda (quedan 3)
- [ ] Generar 4ta frase → Consume 1 moneda (quedan 2)
- [ ] Generar 5ta frase → Consume 1 moneda (queda 1)
- [ ] Generar 6ta frase → Consume 1 moneda (quedan 0)

#### Test 2.4: Sin Monedas (Usuario Registrado)
- [ ] Intentar generar otra frase
- [ ] Debe redirigir automáticamente a `/suscripcion`
- [ ] Verificar que muestra página de suscripción

---

### 3. Usuario Existente (Login Repetido)

#### Test 3.1: Logout y Login
- [ ] Click en botón de logout (icono)
- [ ] Verificar que redirige a página principal
- [ ] Click en "Iniciar sesión"
- [ ] Login con la misma cuenta de Google
- [ ] Verificar que carga las monedas desde Supabase (0 monedas)
- [ ] Verificar que redirige a `/suscripcion` automáticamente

#### Test 3.2: Persistencia Entre Dispositivos
- [ ] Login en dispositivo A → Consumir 3 monedas (quedan 2)
- [ ] Logout
- [ ] Login en dispositivo B con la misma cuenta
- [ ] Verificar que muestra 2 monedas (carga desde DB)
- [ ] Consumir 1 moneda en dispositivo B (queda 1)
- [ ] Volver a dispositivo A y recargar
- [ ] Verificar que muestra 1 moneda (sincronizado)

---

### 4. Usuario Premium

#### Test 4.1: Activar Premium (Manual en DB)
- [ ] Abrir Supabase Dashboard
- [ ] Ir a tabla `User`
- [ ] Editar usuario:
  - `isPremium`: true
  - `premiumUntil`: Fecha futura (ej: 2027-01-01)
- [ ] Guardar cambios

#### Test 4.2: Verificar Premium
- [ ] Recargar la app
- [ ] Verificar que muestra "∞" en lugar de número de monedas
- [ ] Generar 10+ frases
- [ ] Verificar que nunca consume monedas
- [ ] Verificar que nunca redirige a suscripción

#### Test 4.3: Premium Expirado
- [ ] Editar usuario en Supabase:
  - `premiumUntil`: Fecha pasada (ej: 2024-01-01)
- [ ] Recargar la app
- [ ] Verificar que vuelve a mostrar monedas normales
- [ ] Verificar que `isPremium` se actualiza a false automáticamente

---

### 5. Funcionalidad de Voz

#### Test 5.1: Grabación de Audio
- [ ] Click en botón de micrófono (grande, redondo)
- [ ] Permitir acceso al micrófono
- [ ] Verificar que muestra "Grabando..."
- [ ] Verificar que muestra temporizador (0:00, 0:01, etc.)
- [ ] Verificar animación de pulso rojo
- [ ] Hablar: "Estoy en un café y quiero hablarle a la chica de la mesa de al lado"
- [ ] Click en botón de stop (cuadrado)

#### Test 5.2: Transcripción y Generación
- [ ] Verificar que muestra "Contexto detectado: [tu frase]"
- [ ] Verificar que consume 1 moneda
- [ ] Verificar que genera 4 frases con diferentes intensidades:
  - 🎯 25% - Suave
  - 🔥 50% - Equilibrada
  - 🌶️ 75% - Atrevida
  - 🌶️🌶️ 100% - Picante
- [ ] Verificar que cada frase tiene fondo de color
- [ ] Click en una frase → Debe copiar al portapapeles

---

### 6. Slider de Intensidad

#### Test 6.1: Cambio de Intensidad
- [ ] Mover slider a 0% → Verificar emoji 😇 "Muy suave"
- [ ] Mover slider a 25% → Verificar emoji 😊 "Suave"
- [ ] Mover slider a 50% → Verificar emoji 😏 "Equilibrado"
- [ ] Mover slider a 75% → Verificar emoji 😈 "Atrevido"
- [ ] Mover slider a 100% → Verificar emoji 🌶️ "Picante"

#### Test 6.2: Generación con Intensidad
- [ ] Mover slider a 25%
- [ ] Generar frase sin contexto
- [ ] Verificar que la frase es suave/amigable
- [ ] Mover slider a 100%
- [ ] Generar frase sin contexto
- [ ] Verificar que la frase es más atrevida/directa

---

### 7. UI/UX

#### Test 7.1: Header
- [ ] Verificar que muestra logo GileAI
- [ ] Verificar que muestra contador de monedas
- [ ] Si está logueado:
  - [ ] Muestra avatar redondo
  - [ ] Muestra nombre del usuario
  - [ ] Muestra botón de logout
- [ ] Si NO está logueado:
  - [ ] Muestra botón "Premium" (opcional)

#### Test 7.2: Botones y Animaciones
- [ ] Botón "Generar Frase" → Hover debe hacer scale
- [ ] Botón de micrófono → Hover debe hacer scale
- [ ] Corazones flotantes en el fondo
- [ ] Gradientes de fondo (rosa/morado)
- [ ] Efectos glassmorphism en tarjetas

#### Test 7.3: Responsive
- [ ] Abrir en móvil (o DevTools responsive)
- [ ] Verificar que todo se ve bien
- [ ] Verificar que botones son táctiles
- [ ] Verificar que el slider funciona en móvil

---

### 8. Casos Edge

#### Test 8.1: Sin Conexión a Internet
- [ ] Desconectar internet
- [ ] Intentar generar frase
- [ ] Verificar que muestra error apropiado

#### Test 8.2: API Key Inválida
- [ ] Cambiar OPENAI_API_KEY a valor inválido
- [ ] Intentar generar frase
- [ ] Verificar que muestra error

#### Test 8.3: Micrófono Bloqueado
- [ ] Bloquear permisos de micrófono
- [ ] Click en botón de micrófono
- [ ] Verificar que muestra error: "No se pudo acceder al micrófono"

#### Test 8.4: Audio Sin Voz
- [ ] Grabar audio sin hablar (silencio)
- [ ] Verificar que muestra: "No se detectó voz clara"

---

## 🐛 Bugs Conocidos a Verificar

- [ ] ¿Las monedas se sincronizan correctamente entre tabs?
- [ ] ¿El logout limpia correctamente el estado?
- [ ] ¿La primera frase gratis funciona después de logout/login?
- [ ] ¿El contador de monedas se actualiza en tiempo real?
- [ ] ¿El modal de login se cierra después de autenticar?

---

## 📊 Métricas a Monitorear

### En Supabase
- [ ] Número de usuarios registrados
- [ ] Distribución de monedas por usuario
- [ ] Usuarios premium activos
- [ ] Sesiones anónimas creadas

### En Clerk Dashboard
- [ ] Usuarios autenticados
- [ ] Métodos de autenticación usados (Google/Apple/TikTok)
- [ ] Tasa de conversión (anónimo → registrado)

---

## ✅ Checklist Final

- [ ] Todos los tests de usuario anónimo pasan
- [ ] Todos los tests de usuario registrado pasan
- [ ] Todos los tests de usuario premium pasan
- [ ] Funcionalidad de voz funciona correctamente
- [ ] UI/UX es responsive y fluida
- [ ] No hay errores en consola
- [ ] No hay errores en terminal del servidor
- [ ] Datos se guardan correctamente en Supabase
- [ ] Clerk sincroniza correctamente con Supabase

---

## 🚀 Listo para Producción

Una vez que todos los tests pasen, el sistema está listo para:
- [ ] Deploy a producción
- [ ] Configurar webhooks de Clerk en producción
- [ ] Configurar variables de entorno en Vercel/hosting
- [ ] Monitorear logs y errores
- [ ] Configurar analytics (opcional)
