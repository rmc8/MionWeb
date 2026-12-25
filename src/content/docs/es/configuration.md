---
title: Configuración
description: Configura variables de entorno, autenticación OIDC/MFA, almacenamiento compatible con S3, transcripción y búsqueda semántica.
section: Guide
order: 3
---

La mayor parte del comportamiento de Mion se controla mediante variables de entorno y ajustes del servidor dentro de la aplicación.

## Variables de entorno principales

- `APP_KEY`: Clave aleatoria de 32 bytes en formato `base64:...` (obligatoria en producción). También cifra los secretos del servidor (claves API, clave privada VAPID, secreto de webhook y contraseña SMTP) con `enc:v1:` Encrypt-then-MAC; los valores en texto plano existentes siguen siendo legibles.
- `TZ`: Identificador de zona horaria (por ejemplo `UTC` o `Asia/Tokyo`).
- `SERVER_HOST`: Dirección de escucha (por defecto `0.0.0.0` en las imágenes Docker).
- `SERVER_PORT`: Puerto de escucha (por defecto `8000` en las imágenes Docker).
- `APP_URL`: URL base pública de la instancia (por ejemplo `https://mion.example.com`).
- `DATABASE_URL`: Cadena de conexión de SQLite (por defecto dentro de Docker apunta a `/app/data/db/mion.sqlite`).
- `POLL_INTERVAL_SECONDS`: Intervalo de respaldo del planificador de mantenimiento integrado (mínimo `60`). Normalmente `refresh_interval_minutes` (15–1440 min) de Configuración se aplica sin reiniciar; esta variable se usa cuando es `0`.
- `MAX_PARALLEL_DOWNLOADS`: Número máximo de descargas simultáneas de episodios (por defecto `2`). Las descargas adicionales esperan a que quede un hueco y se rechazan con `507 INSUFFICIENT_STORAGE` si no hay suficiente espacio libre en disco.

## Seguridad y obtención de URL

- `ALLOW_PRIVATE_URLS`: Establécelo en `true` solo si necesitas acceder a servicios de bucle invertido o privados (como un Ollama o Qdrant local). En caso contrario, los clientes HTTP salientes bloquean los rangos de IP privados y reservados para evitar SSRF.

## Autenticación (OIDC y MFA)

- OIDC SSO (Authorization Code + PKCE S256), con verificación de firmas de ID tokens mediante JWKS, comprobaciones de `iss` / `aud` / `exp` / `nonce` y vinculación de cuentas por `users.oidc_sub` (no se emparejan cuentas existentes solo por correo)
- Autenticación de dos factores TOTP (con protección frente a reutilización)
- Passkeys (WebAuthn ES256) para inicio de sesión sin contraseña, gestionados en Ajustes → Seguridad
- Restablecimiento de contraseña por SMTP (`AUTH PLAIN`, cliente Rust puro, `POST /api/v1/settings/smtp/test`, `POST /api/v1/auth/password/forgot`, `POST /api/v1/auth/password/reset`)
- Claves API de un solo uso (vinculadas a cuentas de usuario, usadas por MCP / herramientas externas)
- Autenticación opcional mediante cabecera de proxy inverso (`PROXY_AUTH_ENABLED=true`; nombre de cabecera con `PROXY_AUTH_HEADER`, por defecto `x-forwarded-user`). Actívala solo detrás de un proxy de confianza que elimine las cabeceras de identidad enviadas por el cliente.

## Almacenamiento y medios

Mion guarda por defecto el audio descargado en local y admite almacenamiento de objetos compatible con S3 (mediante `object_store`) para descargar los archivos multimedia. Las descargas requieren al menos 16 MB de espacio libre en el volumen multimedia y comprueban el tamaño anunciado del archivo antes de escribir. Configura las políticas de limpieza del almacenamiento en Ajustes para limitar el uso de disco.

Si un feed no tiene carátula, Mion la busca en la web del pódcast (`apple-touch-icon`, logo JSON-LD, `og:image`, icono más grande y luego `/favicon.ico`) como máximo una vez al día por pódcast, limitado al mismo host o a hosts públicos; si no se encuentra nada, se conserva la carátula existente.

## Notificaciones push del navegador

Las notificaciones push del navegador usan la API Web Push. En el primer uso, Mion genera un par de claves VAPID y lo guarda en `server_settings.json`. Sirve Mion mediante HTTPS (o accede a través de `localhost`) para que los navegadores permitan suscripciones push del service worker. Después, activa las notificaciones para cada programa suscrito y anfitrión seguido en Ajustes → Notificaciones.

## Transcripción y búsqueda semántica

La transcripción opcional de episodios permite la búsqueda de texto completo en las transcripciones. Puedes cambiar el modo de búsqueda entre **Híbrido**, **Semántico** y **Palabras clave** en Ajustes, y reconstruir el índice de incrustaciones cuando sea necesario.
