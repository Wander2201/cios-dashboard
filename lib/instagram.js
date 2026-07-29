// lib/instagram.js
//
// Llamadas reales a la Instagram Graph API. Usa el access token de larga duración de la
// cuenta Business/Creator conectada (ver .env.example para cómo obtenerlo).
//
// IMPORTANTE: los nombres de métricas de /insights cambian de vez en cuando entre versiones
// de la Graph API (Meta ha ido retirando "impressions" para varios tipos de contenido).
// Antes de llevar esto a producción, confirmar el set de métricas vigente contra la
// documentación oficial: https://developers.facebook.com/docs/instagram-api/guides/insights

export const GRAPH_API_VERSION = "v21.0";
export const GRAPH_BASE = `https://graph.facebook.com/${GRAPH_API_VERSION}`;

async function graphGet(path, accessToken, params = {}) {
  const url = new URL(`${GRAPH_BASE}${path}`);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  url.searchParams.set("access_token", accessToken);

  const res = await fetch(url.toString(), { cache: "no-store" });
  const data = await res.json();
  if (!res.ok) {
    const message = data?.error?.message || `Graph API respondió ${res.status}`;
    throw new Error(message);
  }
  return data;
}

/** Datos generales de la cuenta: usuario, seguidores, total de publicaciones. */
export async function getAccountOverview(igUserId, accessToken) {
  return graphGet(`/${igUserId}`, accessToken, {
    fields: "username,name,followers_count,media_count",
  });
}

/** Últimas publicaciones de la cuenta (feed + reels), sin sus métricas de insights todavía. */
export async function getRecentMedia(igUserId, accessToken, limit = 14) {
  const data = await graphGet(`/${igUserId}/media`, accessToken, {
    fields: "id,caption,media_type,media_product_type,timestamp,permalink,media_url,thumbnail_url",
    limit,
  });
  return data.data || [];
}

function metricsForMedia(media) {
  const isReel = media.media_product_type === "REELS" || media.media_type === "VIDEO";
  if (isReel) return "plays,reach,saved,shares,likes,comments";
  if (media.media_type === "CAROUSEL_ALBUM") return "reach,saved,shares,likes,comments";
  return "reach,saved,likes,comments";
}

/**
 * Insights de una publicación puntual. Devuelve {} si Meta aún no tiene datos
 * suficientes (posts muy nuevos) en vez de tumbar todo el dashboard.
 */
export async function getMediaInsights(media, accessToken) {
  try {
    const data = await graphGet(`/${media.id}/insights`, accessToken, {
      metric: metricsForMedia(media),
    });
    const out = {};
    (data.data || []).forEach((m) => {
      out[m.name] = m.values?.[0]?.value ?? null;
    });
    return out;
  } catch (err) {
    console.error(`Insights no disponibles para ${media.id}:`, err.message);
    return {};
  }
}

/** Tasa de engagement simple: (likes + comentarios + guardados + compartidos) / alcance. */
export function computeEngagementRate(insights, reach) {
  if (!reach) return null;
  const { likes = 0, comments = 0, saved = 0, shares = 0 } = insights;
  return ((likes + comments + saved + shares) / reach) * 100;
}

export function mediaTypeLabel(media) {
  if (media.media_product_type === "REELS") return "Reel";
  if (media.media_type === "CAROUSEL_ALBUM") return "Carrusel";
  if (media.media_type === "VIDEO") return "Video";
  return "Foto";
}
