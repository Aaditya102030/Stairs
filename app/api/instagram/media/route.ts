import { NextRequest } from "next/server";
import { isAllowedMediaUrl } from "@/lib/instagram-media";

export async function GET(request: NextRequest) {
  const target = request.nextUrl.searchParams.get("url");

  if (!target || !isAllowedMediaUrl(target)) {
    return new Response("Invalid media URL", { status: 400 });
  }

  const headers: Record<string, string> = {
    "User-Agent": "Mozilla/5.0",
    Accept: "*/*",
  };

  // Forward range requests so video seeking and streaming work
  const range = request.headers.get("range");
  if (range) headers.Range = range;

  try {
    const upstream = await fetch(target, { headers });

    if (!upstream.ok && upstream.status !== 206) {
      console.error("Instagram media proxy failed:", upstream.status, target);
      return new Response("Media unavailable", { status: 502 });
    }

    const responseHeaders = new Headers();
    for (const name of [
      "content-type",
      "content-length",
      "content-range",
      "accept-ranges",
    ]) {
      const value = upstream.headers.get(name);
      if (value) responseHeaders.set(name, value);
    }
    responseHeaders.set("Cache-Control", "public, max-age=900");

    return new Response(upstream.body, {
      status: upstream.status,
      headers: responseHeaders,
    });
  } catch (error) {
    console.error("Instagram media proxy error:", error);
    return new Response("Media unavailable", { status: 502 });
  }
}
