import { Handler } from '@netlify/functions';
import { v2 as cloudinary } from 'cloudinary';

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

interface SaveRequest {
  uuid: string;
  path: string;
  data: any;
}

const VALID_UUID = process.env.NEXT_PUBLIC_IMAGE_MANAGEMENT_UUID;

export const handler: Handler = async event => {
  // Handle CORS
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Content-Type': 'application/json',
      } as Record<string, string>,
      body: '',
    };
  }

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
    const body: SaveRequest = JSON.parse(event.body || '{}');
    const { uuid, path, data } = body;

    // Validate UUID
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

    if (!path || !data) {
      return {
        statusCode: 400,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Content-Type': 'application/json',
        } as Record<string, string>,
        body: JSON.stringify({ error: 'Missing path or data' }),
      };
    }

    // Convert data to JSON string
    const jsonData = JSON.stringify(data, null, 2);

    // Upload to Cloudinary as raw file
    const result = await cloudinary.uploader.upload(
      `data:application/json;base64,${Buffer.from(jsonData).toString('base64')}`,
      {
        public_id: path.replace('.json', ''), // Remove .json extension
        resource_type: 'raw',
        folder: 'cms-data', // Store in cms-data folder
      }
    );

    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      } as Record<string, string>,
      body: JSON.stringify({
        success: true,
        url: result.secure_url,
        public_id: result.public_id,
      }),
    };
  } catch (error) {
    console.error('Error saving page data:', error);
    return {
      statusCode: 500,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      } as Record<string, string>,
      body: JSON.stringify({ error: 'Internal server error' }),
    };
  }
};
