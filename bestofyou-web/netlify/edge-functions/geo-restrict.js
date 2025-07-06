// netlify/edge-functions/geo-restrict.js
export default async (request, context) => {
  const country = context.geo?.country?.code || '';
  const europeanCountries = [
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

  const isEuropean = europeanCountries.includes(country);

  // Set a cookie with the country code
  context.cookies.set({
    name: 'nf_country',
    value: country,
    path: '/',
    sameSite: 'Lax',
    secure: true,
    httpOnly: false,
  });

  const response = await context.next();

  // Add headers for client-side use
  response.headers.set('X-Country', country);
  response.headers.set('X-Is-European', isEuropean ? 'true' : 'false');

  return response;
};

export const config = {
  path: '/*',
  onError: 'bypass', // Allow the request to continue even if there's an error
};
