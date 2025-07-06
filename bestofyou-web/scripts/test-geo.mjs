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

const TEST_URL = 'http://localhost:8888/.netlify/functions/send-email';

import fetch from 'node-fetch';

async function testGeoRestriction(countryHeader) {
  try {
    const response = await fetch(TEST_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(countryHeader && { 'x-country': countryHeader }),
      },
      body: JSON.stringify({
        name: 'Test User',
        email: 'test@example.com',
        comment: 'Test submission',
        lang: 'en',
      }),
    });

    const result = await response.json();

    console.log(`Test with country: ${countryHeader || 'None'}`);
    console.log(`Status: ${response.status}`);

    if (countryHeader && !EUROPEAN_COUNTRIES.includes(countryHeader)) {
      console.log('✅ Expected to be blocked (non-European country)');
      if (response.status === 403) {
        console.log('✅ Success: Request was blocked as expected');
      } else {
        console.error('❌ Error: Request should have been blocked with 403 status');
      }
    } else if (countryHeader) {
      console.log('✅ Expected to be allowed (European country)');
      if (response.status === 200) {
        console.log('✅ Success: Request was allowed as expected');
      } else {
        console.error(`❌ Error: Request should have been allowed, got ${response.status}`);
      }
    } else {
      console.log('ℹ️  No country header provided');
    }

    console.log('Response:', result);
    console.log('---');
  } catch (error) {
    console.error(`Error testing ${countryHeader || 'no country'}:`, error.message);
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
