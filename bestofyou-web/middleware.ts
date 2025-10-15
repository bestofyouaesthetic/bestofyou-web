import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const EUROPEAN_COUNTRIES = [
  'AL',
  'AD',
  'AM',
  'AT',
  'AZ',
  'BY',
  'BE',
  'BA',
  'BG',
  'HR',
  'CY',
  'CZ',
  'DK',
  'EE',
  'FI',
  'FR',
  'GE',
  'DE',
  'GR',
  'HU',
  'IS',
  'IE',
  'IT',
  'KZ',
  'XK',
  'LV',
  'LI',
  'LT',
  'LU',
  'MT',
  'MD',
  'MC',
  'ME',
  'NL',
  'MK',
  'NO',
  'PL',
  'PT',
  'RO',
  'RS',
  'RU',
  'SM',
  'SK',
  'SI',
  'ES',
  'SE',
  'CH',
  'TR',
  'UA',
  'GB',
  'VA',
];

export function middleware(request: NextRequest) {
  // Get country from Vercel's geo headers
  // @ts-ignore - Vercel adds geo property at runtime
  const country = request.geo?.country || '';
  const isEuropean = EUROPEAN_COUNTRIES.includes(country);

  // Clone the response
  const response = NextResponse.next();

  // Set custom headers for client-side use
  response.headers.set('X-Country', country);
  response.headers.set('X-Is-European', isEuropean ? 'true' : 'false');

  // Set cookie with country code
  response.cookies.set('user_country', country, {
    path: '/',
    sameSite: 'lax',
    secure: true,
    httpOnly: false,
  });

  return response;
}

// Configure which paths the middleware runs on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (images, etc.)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)',
  ],
};
