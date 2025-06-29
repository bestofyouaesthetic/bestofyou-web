const sharp = require('sharp');
const fs = require('fs').promises;
const path = require('path');

const sizes = [16, 32, 180, 192, 512];

async function generateFavicons() {
  try {
    // Create a buffer from the SVG
    const svgBuffer = await fs.readFile(path.join(__dirname, '../public/favicon.svg'));
    
    // Create a png buffer from the SVG for each size
    for (const size of sizes) {
      const pngBuffer = await sharp(svgBuffer)
        .resize(size, size)
        .png()
        .toBuffer();
      
      // Determine the output filename based on size
      const filename = size <= 32 
        ? `favicon-${size}x${size}.png`
        : size === 180
          ? 'apple-touch-icon.png'
          : `favicon-${size}x${size}.png`;
      
      // Write the file
      await fs.writeFile(path.join(__dirname, `../public/${filename}`), pngBuffer);
      console.log(`Generated ${filename}`);
    }
    
    console.log('Favicon generation complete!');
  } catch (error) {
    console.error('Error generating favicons:', error);
    process.exit(1);
  }
}

generateFavicons();
