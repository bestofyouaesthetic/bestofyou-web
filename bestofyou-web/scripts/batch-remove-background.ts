import fs from 'fs';
import path from 'path';
import { convertImage } from './image-converter';

interface BatchOptions {
  inputDir: string;
  outputDir?: string;
  quality?: number;
  format?: 'webp' | 'png' | 'jpg';
  pattern?: RegExp;
}

async function batchConvertImages({
  inputDir,
  outputDir,
  quality = 80,
  format = 'webp',
  pattern = /\.(jpg|jpeg|png|webp)$/i,
}: BatchOptions) {
  try {
    console.log(`🔄 Starting batch conversion in: ${inputDir}`);

    // Check if input directory exists
    if (!fs.existsSync(inputDir)) {
      throw new Error(`Input directory not found: ${inputDir}`);
    }

    // Create output directory if it doesn't exist
    const finalOutputDir = outputDir || inputDir; // Keep in same folder
    if (!fs.existsSync(finalOutputDir)) {
      fs.mkdirSync(finalOutputDir, { recursive: true });
      console.log(`📁 Created output directory: ${finalOutputDir}`);
    }

    // Get all image files
    const files = fs.readdirSync(inputDir).filter(file => pattern.test(file));

    if (files.length === 0) {
      console.log('❌ No image files found matching the pattern');
      return;
    }

    console.log(`📸 Found ${files.length} image(s) to convert`);

    // Convert each image
    const results = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const inputPath = path.join(inputDir, file);
      const outputPath = path.join(finalOutputDir, file.replace(/\.[^.]+$/, `.${format}`));

      console.log(`\n[${i + 1}/${files.length}] Converting: ${file}`);

      try {
        const result = await convertImage({
          inputPath,
          outputPath,
          quality,
          format,
        });
        results.push({ file, success: true, output: result });
      } catch (error) {
        console.error(`❌ Failed to convert ${file}:`, error);
        results.push({
          file,
          success: false,
          error: error instanceof Error ? error.message : String(error),
        });
      }
    }

    // Summary
    console.log(`\n📊 Batch conversion complete!`);
    console.log(`✅ Successful: ${results.filter(r => r.success).length}`);
    console.log(`❌ Failed: ${results.filter(r => !r.success).length}`);

    if (results.some(r => !r.success)) {
      console.log(`\nFailed files:`);
      results
        .filter(r => !r.success)
        .forEach(r => {
          console.log(`  - ${r.file}: ${r.error}`);
        });
    }

    return results;
  } catch (error) {
    console.error('❌ Error in batch conversion:', error);
    throw error;
  }
}

// CLI usage
async function main() {
  const args = process.argv.slice(2);

  // Fixed input directory - only process "webp-gen" folder
  const inputDir = './public/webp-gen';

  // Check if help is requested
  if (args.includes('--help') || args.includes('-h')) {
    console.log(`
Usage: tsx scripts/batch-remove-background.ts [options]

This script converts images in the "./public/webp-gen" folder to WebP format.

Options:
  --output <dir>        Output directory (default: ./public/webp-gen - same folder)
  --quality <number>    Image quality (1-100, default: 80)
  --format <format>     Output format: webp, png, jpg (default: webp)
  --pattern <regex>     File pattern regex (default: \\.(jpg|jpeg|png|webp)$)

Examples:
  tsx scripts/batch-remove-background.ts
  tsx scripts/batch-remove-background.ts --quality 90 --format png
  tsx scripts/batch-remove-background.ts --output ./public/processed
    `);
    process.exit(0);
  }

  let outputDir: string | undefined;
  let quality = 80;
  let format: 'webp' | 'png' | 'jpg' = 'webp';
  let pattern = /\.(jpg|jpeg|png|webp)$/i;

  // Parse options
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--output' && args[i + 1]) {
      outputDir = args[i + 1];
      i++; // skip next argument
    } else if (args[i] === '--quality' && args[i + 1]) {
      quality = parseInt(args[i + 1]);
      i++; // skip next argument
    } else if (args[i] === '--format' && args[i + 1]) {
      format = args[i + 1] as 'webp' | 'png' | 'jpg';
      i++; // skip next argument
    } else if (args[i] === '--pattern' && args[i + 1]) {
      pattern = new RegExp(args[i + 1]);
      i++; // skip next argument
    }
  }

  try {
    await batchConvertImages({ inputDir, outputDir, quality, format, pattern });
  } catch (error) {
    process.exit(1);
  }
}

// Export for use in other scripts
export { batchConvertImages };

// Run CLI if this file is executed directly
if (require.main === module) {
  main();
}
