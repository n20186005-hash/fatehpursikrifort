export function onRequest({ request }: { request: Request }): Response {
  return new Response(
    request.method === "HEAD" ? null : JSON.stringify({ error: "weather_retired" }),
    {
      status: 410,
      headers: {
        "Cache-Control": "no-store",
        "Content-Type": "application/json; charset=utf-8",
        "Access-Control-Allow-Origin": "*",
      },
    }
  );
}
