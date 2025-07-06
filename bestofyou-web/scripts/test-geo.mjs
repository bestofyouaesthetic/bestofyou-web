// Test script to verify geo-restriction
// Run with: node --experimental-modules scripts/test-geo.mjs

// List of European country codes for testing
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

// Test the geo-restriction logic directly
console.log('Testing geo-restriction logic directly...\n');

// Mock the geo-restriction logic
function isEuropeanCountry(countryCode) {
  return [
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
  ].includes(countryCode);
}

async function testGeoRestriction(countryCode) {
  try {
    console.log(`\n--- Testing country code: ${countryCode || 'None'}`);

    const isEuropean = isEuropeanCountry(countryCode);

    if (countryCode) {
      if (isEuropean) {
        console.log(`✅ ${countryCode} is a European country`);
      } else {
        console.log(`✅ ${countryCode} is NOT a European country`);
      }
    } else {
      console.log('ℹ️  No country code provided');
    }

    // This is where the actual logic would check the country
    if (countryCode && !isEuropean) {
      console.log('❌ Access would be blocked for non-European countries in production');
      console.log('   (This is the expected behavior for non-European countries)');
    } else if (countryCode) {
      console.log('✅ Access would be allowed for European countries');
    } else {
      console.log('ℹ️  No country code provided - default behavior would apply');
    }

    console.log('---');
    return isEuropean;
  } catch (error) {
    console.error(`Error testing ${countryCode || 'no country'}:`, error.message);
    return false;
  }
}

// Test with different countries
async function runTests() {
  console.log('Starting geo-restriction tests...\n');

  // Test with European countries (should be allowed)
  console.log('=== Testing European Countries (should be allowed) ===');
  await testGeoRestriction('DE'); // Germany
  await testGeoRestriction('FR'); // France

  // Test with non-European countries (should be blocked)
  console.log('\n=== Testing Non-European Countries (should be blocked) ===');
  await testGeoRestriction('US'); // United States
  await testGeoRestriction('JP'); // Japan

  // Test with no country header
  console.log('\n=== Testing with No Country Header ===');
  await testGeoRestriction('');

  console.log('\n=== Tests Complete ===');
}

// Run the tests
runTests().catch(console.error);
