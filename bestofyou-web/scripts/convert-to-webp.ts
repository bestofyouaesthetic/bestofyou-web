import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

// Configuration matching the upload function
const QUALITY = 85;
const EFFORT = 6;

// Supported input formats
const SUPPORTED_FORMATS = ['.png', '.jpeg', '.jpg'];

// Function to check if file is a supported image format
const isSupportedImage = (filePath: string): boolean => {
  const ext = path.extname(filePath).toLowerCase();
  return SUPPORTED_FORMATS.includes(ext);
};

// Function to generate WebP filename
const generateWebPFilename = (originalPath: string): string => {
  const ext = path.extname(originalPath);
  return originalPath.replace(ext, '.webp');
};

// Function to convert single image to WebP
const convertToWebP = async (inputPath: string, outputPath: string): Promise<void> => {
  try {
    console.log(`🔄 Converting: ${path.basename(inputPath)}`);

    // Read the image file
    const imageBuffer = fs.readFileSync(inputPath);

    // Convert to WebP using the same logic as upload function
    const processedBuffer = await sharp(imageBuffer)
      .webp({ quality: QUALITY, effort: EFFORT })
      .toBuffer();

    // Write the WebP file
    fs.writeFileSync(outputPath, processedBuffer);

    console.log(`✅ Created: ${path.basename(outputPath)}`);
  } catch (error) {
    console.error(`❌ Error converting ${inputPath}:`, error);
  }
};

// Function to check if WebP version already exists
const hasWebPVersion = (inputPath: string): boolean => {
  const webpPath = generateWebPFilename(inputPath);
  return fs.existsSync(webpPath);
};

// Main function
const main = async (): Promise<void> => {
  const webpGenDir = path.join(process.cwd(), 'public', 'webp-gen');

  // Check if directory exists
  if (!fs.existsSync(webpGenDir)) {
    console.error(`❌ Directory not found: ${webpGenDir}`);
    process.exit(1);
  }

  console.log(`📁 Processing directory: ${webpGenDir}`);

  // Read all files in the directory
  const files = fs.readdirSync(webpGenDir);

  // Filter for supported image files
  const imageFiles = files.filter(file => {
    const filePath = path.join(webpGenDir, file);
    return fs.statSync(filePath).isFile() && isSupportedImage(file);
  });

  if (imageFiles.length === 0) {
    console.log('ℹ️  No supported image files found (.png, .jpeg, .jpg)');
    return;
  }

  // Filter for images that don't have WebP versions yet
  const unconvertedFiles = imageFiles.filter(file => {
    const filePath = path.join(webpGenDir, file);
    return !hasWebPVersion(filePath);
  });

  console.log(`📸 Found ${imageFiles.length} image(s) total:`);
  imageFiles.forEach(file => {
    const filePath = path.join(webpGenDir, file);
    const hasWebP = hasWebPVersion(filePath);
    const status = hasWebP ? '✅ (WebP exists)' : '⏳ (needs conversion)';
    console.log(`   - ${file} ${status}`);
  });
  console.log('');

  if (unconvertedFiles.length === 0) {
    console.log('🎉 All images already have WebP versions!');
    return;
  }

  console.log(`🔄 Converting ${unconvertedFiles.length} image(s) that need conversion:`);

  // Convert only images that don't have WebP versions
  for (const file of unconvertedFiles) {
    const inputPath = path.join(webpGenDir, file);
    const outputPath = generateWebPFilename(inputPath);

    await convertToWebP(inputPath, outputPath);
  }

  console.log('');
  console.log('🎉 Conversion complete!');
};

// Run the script
main().catch(error => {
  console.error('❌ Script failed:', error);
  process.exit(1);
});
