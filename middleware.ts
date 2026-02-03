import { NextRequest } from 'next/server'

export const config = {
  matcher: '/:path*', // proxy EVERYTHING
}

const originHost = process.env.ORIGIN_HOST!
const originProtocol = process.env.ORIGIN_PROTOCOL || 'https'

export async function middleware(req: NextRequest) {
  const url = new URL(req.url)
  url.protocol = originProtocol
  url.hostname = originHost
  // pathname + search preserved automatically

  const headers = new Headers(req.headers)
  headers.set('host', originHost)
  headers.set('x-forwarded-host', originHost)
  headers.set('x-forwarded-proto', 'https')

  return fetch(url.toString(), {
    method: req.method,
    headers,
    body:
      req.method === 'GET' || req.method === 'HEAD'
        ? undefined
        : req.body,
  })
}

