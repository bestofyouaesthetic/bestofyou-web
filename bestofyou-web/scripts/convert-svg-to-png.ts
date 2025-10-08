import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

interface ConvertSvgToPngOptions {
  inputPath: string;
  outputPath?: string;
  width?: number;
  height?: number;
  backgroundColor?: string;
}

async function convertSvgToPng({
  inputPath,
  outputPath,
  width = 1200,
  height = 630,
  backgroundColor = 'white',
}: ConvertSvgToPngOptions) {
  try {
    console.log(`🔄 Converting SVG to PNG: ${inputPath}`);

    // Check if input file exists
    if (!fs.existsSync(inputPath)) {
      throw new Error(`Input file not found: ${inputPath}`);
    }

    // Check if it's an SVG file
    if (!inputPath.toLowerCase().endsWith('.svg')) {
      throw new Error('Input file must be an SVG file');
    }

    // Generate output path if not provided
    if (!outputPath) {
      const ext = path.extname(inputPath);
      const name = path.basename(inputPath, ext);
      const dir = path.dirname(inputPath);
      outputPath = path.join(dir, `${name}.png`);
    }

    console.log(`📐 Converting to PNG with dimensions: ${width}x${height}px`);
    console.log(`🎨 Background color: ${backgroundColor}`);

    // Read SVG file
    const svgBuffer = fs.readFileSync(inputPath);

    // Convert SVG to PNG using sharp
    // Sharp will maintain aspect ratio if only one dimension is provided
    await sharp(svgBuffer, { density: 300 })
      .resize(width, height, {
        fit: 'contain',
        background: backgroundColor,
      })
      .png({ quality: 100, compressionLevel: 9 })
      .toFile(outputPath);

    // Get file size
    const stats = fs.statSync(outputPath);
    const fileSizeInKB = (stats.size / 1024).toFixed(2);

    console.log(`✅ PNG image saved at: ${outputPath}`);
    console.log(`📦 File size: ${fileSizeInKB} KB`);

    return outputPath;
  } catch (error) {
    console.error('❌ Error converting SVG to PNG:', error);
    throw error;
  }
}

// CLI usage
async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log(`
Usage: tsx scripts/convert-svg-to-png.ts <input-svg-path> [output-png-path] [options]

Options:
  --width <number>      Image width in pixels (default: 1200)
  --height <number>     Image height in pixels (default: 630)
  --bg <color>          Background color (default: white)
                        Use 'transparent' for transparent background

Examples:
  # Convert with default settings (1200x630, white background)
  tsx scripts/convert-svg-to-png.ts public/logos/logo_2_vertical.svg

  # Convert with custom dimensions
  tsx scripts/convert-svg-to-png.ts public/logos/logo_2_vertical.svg --width 1200 --height 630

  # Convert with transparent background
  tsx scripts/convert-svg-to-png.ts public/logos/logo_2_vertical.svg --bg transparent

  # Convert with custom output path
  tsx scripts/convert-svg-to-png.ts public/logos/logo_2_vertical.svg public/og-image.png
    `);
    process.exit(1);
  }

  const inputPath = args[0];
  let outputPath = args[1] && !args[1].startsWith('--') ? args[1] : undefined;
  let width = 1200;
  let height = 630;
  let backgroundColor = 'white';

  // Parse options
  for (let i = outputPath ? 2 : 1; i < args.length; i++) {
    if (args[i] === '--width' && args[i + 1]) {
      width = parseInt(args[i + 1]);
      i++; // skip next argument
    } else if (args[i] === '--height' && args[i + 1]) {
      height = parseInt(args[i + 1]);
      i++; // skip next argument
    } else if (args[i] === '--bg' && args[i + 1]) {
      backgroundColor = args[i + 1];
      i++; // skip next argument
    }
  }

  try {
    await convertSvgToPng({
      inputPath,
      outputPath,
      width,
      height,
      backgroundColor,
    });
    process.exit(0);
  } catch (error) {
    process.exit(1);
  }
}

// Export for use in other scripts
export { convertSvgToPng };

// Run CLI if this file is executed directly
if (require.main === module) {
  main();
}
