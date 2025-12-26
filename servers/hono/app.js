import { Hono } from 'hono'
import { serve } from '@hono/node-server'

const app = new Hono()

app.get('/', (c) => {
  return c.json({ message: 'Hono Server' })
})

app.get('/api/v1/health', (c) => {
  return c.json({
    success: true,
    message: 'API is running',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  })
})

serve({
  fetch: app.fetch,
  port: 3010,
  hostname: '0.0.0.0'
}, (info) => {
  console.log(`Server running on port ${info.port}`)
})
