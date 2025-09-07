import { Handler } from '@netlify/functions';
import { v2 as cloudinary } from 'cloudinary';

interface UploadRequest {
  treatmentKey: string;
  category: string;
  imageType: 'input' | 'result';
  imageData: string; // base64 encoded image
  fileName: string;
}

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const handler: Handler = async event => {
  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  try {
    const { treatmentKey, category, imageType, imageData, fileName }: UploadRequest = JSON.parse(
      event.body || '{}'
    );

    // Validate required fields
    if (!treatmentKey || !category || !imageType || !imageData || !fileName) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Missing required fields' }),
      };
    }

    // Validate image type
    if (!['input', 'result'].includes(imageType)) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Invalid image type' }),
      };
    }

    // Generate filename based on treatment and image type
    const fileExtension = fileName.split('.').pop() || 'webp';
    const imageNumber = imageType === 'input' ? '1' : '2';
    const targetFileName = `${treatmentKey}_${imageNumber}.${fileExtension}`;

    // Create folder path for Cloudinary
    const folderPath = `behandlungen/${category}/${treatmentKey}`;

    // Upload to Cloudinary
    const uploadResult = await cloudinary.uploader.upload(
      `data:image/${fileExtension};base64,${imageData}`,
      {
        folder: folderPath,
        public_id: `${treatmentKey}_${imageNumber}`,
        resource_type: 'auto',
        format: 'webp', // Convert to WebP for optimization
        quality: 'auto',
        fetch_format: 'auto',
      }
    );

    // Return success response
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
      },
      body: JSON.stringify({
        success: true,
        message: 'Image uploaded successfully to Cloudinary! ✅',
        filePath: uploadResult.secure_url,
        fileName: targetFileName,
        cloudinaryId: uploadResult.public_id,
        folder: folderPath,
      }),
    };
  } catch (error) {
    console.error('Upload error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: 'Internal server error',
        details: error instanceof Error ? error.message : 'Unknown error',
      }),
    };
  }
};

export { handler };
