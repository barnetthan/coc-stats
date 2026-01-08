import { fetchPlayer } from "@/app/lib/data";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const tag = searchParams.get("tag");

  if (!tag) {
    return new Response(JSON.stringify({ error: "No tag provided" }), {
      status: 400,
    });
  }

  try {
    const data = await fetchPlayer(tag);
    return Response.json(data);
  } catch (err) {
    return new Response(JSON.stringify({ error: "Failed to fetch player" }), {
      status: 500,
    });
  }
}
