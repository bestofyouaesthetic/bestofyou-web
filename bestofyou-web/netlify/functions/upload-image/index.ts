import { Handler } from '@netlify/functions';
import { v2 as cloudinary } from 'cloudinary';
import sharp from 'sharp';

interface UploadRequest {
  imageData: string; // base64 encoded image
  fileName: string;
  folderPath?: string; // Optional custom folder path
  publicId?: string; // Optional custom public ID
  quality?: number; // Optional image quality (default: 85)
}

// Generate public ID from filename (remove extension and make lowercase)
const generatePublicId = (fileName: string): string => {
  return fileName.replace(/\.[^/.]+$/, '').toLowerCase();
};

// Generate folder path from filename if not provided
const generateFolderPath = (fileName: string): string => {
  const nameWithoutExt = fileName.replace(/\.[^/.]+$/, '').toLowerCase();
  return `uploads/${nameWithoutExt}`;
};

// Valid UUID for access - read from environment variables
const VALID_UUID = process.env.NEXT_PUBLIC_IMAGE_MANAGEMENT_UUID;

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const handler: Handler = async event => {
  // Handle CORS preflight requests
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
        'Access-Control-Allow-Methods': 'POST, OPTIONS, GET',
        'Access-Control-Max-Age': '86400',
        'Content-Type': 'application/json',
      } as Record<string, string>,
      body: '',
    };
  }

  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      } as Record<string, string>,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  try {
    // Validate UUID from query parameters
    const uuid =
      event.queryStringParameters && typeof event.queryStringParameters === 'object'
        ? event.queryStringParameters['uuid']
        : undefined;

    if (!uuid || uuid !== VALID_UUID) {
      return {
        statusCode: 403,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Content-Type': 'application/json',
        } as Record<string, string>,
        body: JSON.stringify({ error: 'Access denied - invalid UUID' }),
      };
    }

    const {
      imageData,
      fileName,
      folderPath,
      publicId,
      quality = 85,
    }: UploadRequest = JSON.parse(event.body || '{}');

    // Validate required fields
    if (!imageData || !fileName) {
      return {
        statusCode: 400,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Content-Type': 'application/json',
        } as Record<string, string>,
        body: JSON.stringify({ error: 'Missing required fields: imageData and fileName' }),
      };
    }

    // Generate folder path and public ID if not provided
    const finalFolderPath = folderPath || generateFolderPath(fileName);
    const finalPublicId = publicId || generatePublicId(fileName);

    console.log('🔍 Upload debug:', {
      fileName,
      finalFolderPath,
      finalPublicId,
      quality,
    });

    // Process image and always convert to WebP
    const imageBuffer = Buffer.from(imageData, 'base64');

    // Always convert to WebP for consistency and smaller file sizes
    const processedBuffer = await sharp(imageBuffer).webp({ quality, effort: 6 }).toBuffer();

    const mimeType = 'image/webp';

    // Convert processed buffer back to base64 for Cloudinary
    const processedBase64 = processedBuffer.toString('base64');

    // Generate final filename with .webp extension
    const finalFileName = fileName.includes('.')
      ? fileName.replace(/\.[^/.]+$/, '.webp')
      : `${fileName}.webp`;

    console.log('✅ Using final filename:', finalFileName);

    const uploadResult = await cloudinary.uploader.upload(
      `data:${mimeType};base64,${processedBase64}`,
      {
        folder: finalFolderPath,
        public_id: finalPublicId,
        resource_type: 'image',
        format: 'webp',
        quality: 'auto',
        fetch_format: 'auto',
        overwrite: true, // Force overwrite existing image with same public_id
        invalidate: true, // Force CDN cache invalidation
      }
    );

    // Return success response
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
        'Access-Control-Allow-Methods': 'POST, OPTIONS, GET',
        'Access-Control-Max-Age': '86400',
      } as Record<string, string>,
      body: JSON.stringify({
        success: true,
        message: 'Image uploaded successfully to Cloudinary! ✅',
        imageUrl: uploadResult.secure_url,
        fileName: finalFileName,
        cloudinaryId: uploadResult.public_id,
        folder: finalFolderPath,
        quality: quality,
      }),
    };
  } catch (error) {
    console.error('Upload error:', error);
    return {
      statusCode: 500,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
        'Access-Control-Allow-Methods': 'POST, OPTIONS, GET',
        'Content-Type': 'application/json',
      } as Record<string, string>,
      body: JSON.stringify({
        error: 'Internal server error',
        details: error instanceof Error ? error.message : 'Unknown error',
      }),
    };
  }
};

export { handler };
