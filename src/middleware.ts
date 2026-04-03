import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Middleware to add cache status headers for debugging and monitoring.
 * This helps verify Cloudflare Workers edge caching behavior.
 */
export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  if (request.nextUrl.pathname.startsWith('/products')) {
    // In Cloudflare Workers runtime, request.cf.cacheStatus is set
    const status: string = (request.cf as any)?.cacheStatus || 'MISS';
    response.headers.set(
      'cache-control',
      'public, s-maxage=60, stale-while-revalidate=59'
    );
    response.headers.set('x-cache-status', status);
  }

  return response;
}

/**
 * Apply middleware to product listing routes only
 */
export const config = {
  matcher: ['/products', '/products/:path*'],
};
