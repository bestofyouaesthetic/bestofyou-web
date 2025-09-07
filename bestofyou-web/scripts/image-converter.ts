import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

interface ConvertImageOptions {
  inputPath: string;
  outputPath?: string;
  quality?: number;
  format?: 'webp' | 'png' | 'jpg';
}

async function convertImage({
  inputPath,
  outputPath,
  quality = 80,
  format = 'webp',
}: ConvertImageOptions) {
  try {
    console.log(`🔄 Converting image: ${inputPath}`);

    // Check if input file exists
    if (!fs.existsSync(inputPath)) {
      throw new Error(`Input file not found: ${inputPath}`);
    }

    // Generate output path if not provided
    if (!outputPath) {
      const ext = path.extname(inputPath);
      const name = path.basename(inputPath, ext);
      const dir = path.dirname(inputPath);
      outputPath = path.join(dir, `${name}.${format}`);
    }

    // Load and convert image
    console.log(`🔄 Converting to ${format.toUpperCase()}...`);
    const inputBuffer = fs.readFileSync(inputPath);
    let sharpInstance = sharp(inputBuffer);

    switch (format) {
      case 'webp':
        sharpInstance = sharpInstance.webp({ quality });
        break;
      case 'png':
        sharpInstance = sharpInstance.png({ quality });
        break;
      case 'jpg':
        sharpInstance = sharpInstance.jpeg({ quality });
        break;
    }

    await sharpInstance.toFile(outputPath);

    console.log(`✅ Converted image saved at: ${outputPath}`);
    return outputPath;
  } catch (error) {
    console.error('❌ Error converting image:', error);
    throw error;
  }
}

// CLI usage
async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log(`
Usage: tsx scripts/image-converter.ts <input-path> [output-path] [options]

Options:
  --quality <number>    Image quality (1-100, default: 80)
  --format <format>     Output format: webp, png, jpg (default: webp)

Examples:
  tsx scripts/image-converter.ts input.jpg
  tsx scripts/image-converter.ts input.jpg output.webp
  tsx scripts/image-converter.ts input.jpg --quality 90 --format png
    `);
    process.exit(1);
  }

  const inputPath = args[0];
  let outputPath = args[1];
  let quality = 80;
  let format: 'webp' | 'png' | 'jpg' = 'webp';

  // Parse options
  for (let i = 2; i < args.length; i++) {
    if (args[i] === '--quality' && args[i + 1]) {
      quality = parseInt(args[i + 1]);
      i++; // skip next argument
    } else if (args[i] === '--format' && args[i + 1]) {
      format = args[i + 1] as 'webp' | 'png' | 'jpg';
      i++; // skip next argument
    }
  }

  try {
    await convertImage({ inputPath, outputPath, quality, format });
  } catch (error) {
    process.exit(1);
  }
}

// Export for use in other scripts
export { convertImage };

// Run CLI if this file is executed directly
if (require.main === module) {
  main();
}
