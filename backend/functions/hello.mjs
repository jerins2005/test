export default async function handler(request) {
  if (request.method !== "GET") {
    return Response.json(
      { error: "Method not allowed" },
      { status: 405, headers: { Allow: "GET" } },
    );
  }

  return Response.json({
    message: "Hello from your Netlify Function!",
  });
}
