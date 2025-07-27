const fs = require('fs');
const path = require('path');

// Copy public directory to out directory
function copyPublicToOut() {
  const publicDir = path.join(process.cwd(), 'public');
  const outDir = path.join(process.cwd(), 'out');

  // Check if public directory exists
  if (!fs.existsSync(publicDir)) {
    console.log('Public directory does not exist, skipping copy');
    return;
  }

  // Create out directory if it doesn't exist
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  // Copy all files from public to out
  function copyDirectory(src, dest) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }

    const files = fs.readdirSync(src);
    
    for (const file of files) {
      const srcPath = path.join(src, file);
      const destPath = path.join(dest, file);
      
      const stat = fs.statSync(srcPath);
      
      if (stat.isDirectory()) {
        copyDirectory(srcPath, destPath);
      } else {
        fs.copyFileSync(srcPath, destPath);
        console.log(`Copied: ${file}`);
      }
    }
  }

  try {
    copyDirectory(publicDir, outDir);
    console.log('✅ Successfully copied public files to out directory');
  } catch (error) {
    console.error('❌ Error copying public files:', error);
    process.exit(1);
  }
}

copyPublicToOut(); 