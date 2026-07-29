# Creator Intelligence OS — Dashboard v1

Dashboard Inteligente v1 del Bloque 1: se conecta de verdad a la Instagram Graph API (no datos
de ejemplo) usando la app **CIOS** ya creada en Meta for Developers, con los permisos que ya
están configurados en modo prueba (`instagram_basic`, `instagram_manage_insights`,
`pages_read_engagement`, `business_management`, `pages_show_list`).

## Stack

- **Next.js 14** (App Router) — frontend + backend en el mismo proyecto.
- **Supabase** (Postgres) — para guardar historial de métricas (`supabase/schema.sql`) y,
  más adelante, autenticación de clientes del Client Portal.
- **Instagram Graph API** — llamadas reales en `lib/instagram.js`.
- **Chart.js** — gráfico de alcance por publicación.

## Cómo correrlo

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Copiar `.env.example` a `.env.local` y llenar las variables:
   - `IG_ACCESS_TOKEN` / `IG_USER_ID`: ver la sección siguiente.
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`:
     se obtienen creando un proyecto gratis en [supabase.com](https://supabase.com) → Project
     Settings → API.
3. Correr el esquema de base de datos: en el editor SQL de Supabase, pegar y ejecutar el
   contenido de `supabase/schema.sql`.
4. Levantar el proyecto:
   ```bash
   npm run dev
   ```
   Abrir `http://localhost:3000` — debe mostrar el Dashboard con datos reales de la cuenta
   configurada.

## Cómo obtener `IG_ACCESS_TOKEN` e `IG_USER_ID`

1. En [developers.facebook.com/tools/explorer](https://developers.facebook.com/tools/explorer),
   seleccionar la app **CIOS**.
2. Generar un token de usuario con los permisos ya configurados (`instagram_basic`,
   `instagram_manage_insights`, `pages_read_engagement`, `business_management`,
   `pages_show_list`).
3. Ese token dura ~1 hora. Para desarrollo está bien, pero para no regenerarlo todo el tiempo,
   cambiarlo por uno de **larga duración (~60 días)**:
   ```
   GET https://graph.facebook.com/v21.0/oauth/access_token
       ?grant_type=fb_exchange_token
       &client_id={APP_ID}
       &client_secret={APP_SECRET}
       &fb_exchange_token={TOKEN_CORTO}
   ```
   (`APP_ID` y `APP_SECRET` están en el panel de la app CIOS, en Configuración → Básica.)
4. Para obtener el `IG_USER_ID` (el ID numérico de la cuenta de Instagram, no el @usuario):
   ```
   GET https://graph.facebook.com/v21.0/me/accounts?fields=instagram_business_account&access_token={TOKEN}
   ```
   El campo `instagram_business_account.id` de la página de Facebook vinculada a @3dkey_rd es
   el valor que va en `IG_USER_ID`.

Antes de llevar esto a producción, hace falta automatizar este intercambio de token (hoy es
manual) y guardar el token en Supabase en vez de una variable de entorno fija, para que cada
cuenta piloto pueda conectar la suya sin que un desarrollador tenga que tocar el código cada
vez — eso es justo lo que habilita **App Review** (pendiente, siguiente ítem del Bloque 1).

## Qué falta después de este scaffold

- Guardar un snapshot de cada `media_snapshots` en Supabase (vía un cron o al cargar el
  dashboard) para habilitar comparativas históricas.
- Reemplazar el token fijo por un flujo de conexión por cuenta (OAuth) una vez que la app pase
  App Review.
- Los paneles "Insights de IA" y "Recomendaciones" quedan como placeholder — se conectan a la
  API de Claude en el Bloque 2 (IA Estratégica).
- Desplegar en Vercel + conectar el proyecto de Supabase de producción.

## Estructura

```
app/
  layout.js
  globals.css
  page.js                      → Dashboard (cliente), consume /api/instagram/insights
  api/instagram/insights/route.js → Endpoint real: llama a la Graph API
components/
  Sidebar.js                   → Navegación con los módulos futuros bloqueados por bloque
  ReachChart.js                → Gráfico de alcance (Chart.js)
lib/
  instagram.js                 → Funciones que llaman a la Instagram Graph API
  supabaseClient.js            → Clientes de Supabase (browser + service role)
supabase/
  schema.sql                   → Tablas accounts / media_snapshots
```
