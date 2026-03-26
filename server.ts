import { serve } from "https://deno.land/std@0.224.0/http/server.ts";

serve(async (req) => {
  const url = new URL(req.url);
  const videoUrl = url.searchParams.get("url");

  if (!videoUrl) {
    return new Response(
      JSON.stringify({ error: "Missing video URL" }),
      { status: 400 }
    );
  }

  try {
    const api = `https://www.youtube.com/oembed?url=${videoUrl}&format=json`;
    const res = await fetch(api);
    const data = await res.json();

    const response = {
      title: data.title,
      author: data.author_name,
      thumbnail: data.thumbnail_url,
      // fake duration (kyunki oEmbed nahi deta)
      duration: "Unknown",
      qualities: ["144p", "360p", "720p", "1080p"]
    };

    return new Response(JSON.stringify(response), {
      headers: { "Content-Type": "application/json" },
    });

  } catch (err) {
    return new Response(
      JSON.stringify({ error: "Failed to fetch video data" }),
      { status: 500 }
    );
  }
});
