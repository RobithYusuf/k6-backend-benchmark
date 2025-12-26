const server = Bun.serve({
  port: 3011,
  hostname: "0.0.0.0",
  fetch(req) {
    const url = new URL(req.url);
    
    if (url.pathname === "/api/v1/health") {
      return Response.json({
        success: true,
        message: "API is running",
        version: "1.0.0",
        timestamp: new Date().toISOString()
      });
    }
    
    if (url.pathname === "/") {
      return Response.json({ message: "Bun Server" });
    }
    
    return new Response("Not Found", { status: 404 });
  },
});

console.log(`Server running on port ${server.port}`);
