
export async function onRequest(context) {
  const { request } = context;

  if (request.headers.get("Upgrade")?.toLowerCase() !== "websocket") {
    return new Response("OrbitalSMP Eaglercraft Gateway", {
      status: 200,
    });
  }

  return new Response(
    "WebSocket proxy requires a compatible TCP/WebSocket bridge.",
    { status: 501 }
  );
}
