#!/usr/bin/env node

/**
 * Simple password encryption utility
 * Usage: node scripts/generate-password.js "your-password"
 */

const password = process.argv[2];

if (!password) {
  console.log('Usage: node scripts/generate-password.js "your-password"');
  console.log('Example: node scripts/generate-password.js "mySecurePassword123"');
  process.exit(1);
}

// Simple base64 encoding (not secure, just obfuscation)
const encrypted = Buffer.from(password).toString('base64');

console.log('\n🔐 Password Encryption Results:');
console.log('================================');
console.log(`Original password: ${password}`);
console.log(`Encrypted password: ${encrypted}`);
console.log('\n📝 To use this in your code:');
console.log(`const ENCRYPTED_PASSWORD = '${encrypted}';`);
console.log('\n⚠️  Note: This is basic obfuscation, not secure encryption!');
console.log('   For production, use proper encryption libraries.');
