// app/api/instagram/insights/route.js
//
// Endpoint real: llama a la Instagram Graph API (no datos de ejemplo) usando las
// credenciales de .env.local y devuelve todo lo que necesita el Dashboard v1.

import { NextResponse } from "next/server";
import {
  getAccountOverview,
  getRecentMedia,
  getMediaInsights,
  computeEngagementRate,
  mediaTypeLabel,
} from "@/lib/instagram";

export const dynamic = "force-dynamic";

export async function GET() {
  const accessToken = process.env.IG_ACCESS_TOKEN;
  const igUserId = process.env.IG_USER_ID;

  if (!accessToken || !igUserId) {
    return NextResponse.json(
      {
        error:
          "Faltan IG_ACCESS_TOKEN o IG_USER_ID. Configúralos en .env.local (ver .env.example y el README).",
      },
      { status: 500 }
    );
  }

  try {
    const account = await getAccountOverview(igUserId, accessToken);
    const media = await getRecentMedia(igUserId, accessToken, 14);

    let totalReach = 0;
    let engagementSum = 0;
    let engagementCount = 0;

    const posts = [];
    for (const m of media) {
      const insights = await getMediaInsights(m, accessToken);
      const reach = insights.reach ?? 0;
      const engagementRate = computeEngagementRate(insights, reach);

      totalReach += reach;
      if (engagementRate !== null) {
        engagementSum += engagementRate;
        engagementCount += 1;
      }

      posts.push({
        id: m.id,
        date: m.timestamp,
        type: mediaTypeLabel(m),
        permalink: m.permalink,
        thumbnailUrl: m.thumbnail_url || m.media_url || null,
        reach,
        engagementRate: engagementRate !== null ? Number(engagementRate.toFixed(1)) : null,
        insights,
      });
    }

    const avgEngagementRate = engagementCount ? engagementSum / engagementCount : null;

    return NextResponse.json({
      account: {
        username: account.username,
        followers: account.followers_count,
        mediaCount: account.media_count,
      },
      kpis: {
        totalReach,
        avgEngagementRate: avgEngagementRate !== null ? Number(avgEngagementRate.toFixed(1)) : null,
        postsAnalyzed: posts.length,
      },
      posts,
      generatedAt: new Date().toISOString(),
    });
  } catch (err) {
    console.error("Error consultando Instagram Graph API:", err);
    return NextResponse.json({ error: err.message || "Error desconocido" }, { status: 502 });
  }
}
