export async function GET() {
  const response = {
    success: true,
    message: 'API is running',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  }
  
  return Response.json(response)
}
