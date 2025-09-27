import { Handler } from '@netlify/functions';
import { v2 as cloudinary } from 'cloudinary';

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const VALID_UUID = process.env.NEXT_PUBLIC_IMAGE_MANAGEMENT_UUID;

export const handler: Handler = async event => {
  // Handle CORS
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'GET, OPTIONS',
        'Content-Type': 'application/json',
      } as Record<string, string>,
      body: '',
    };
  }

  if (event.httpMethod !== 'GET') {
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
    const { uuid, path } = event.queryStringParameters || {};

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

    if (!path) {
      return {
        statusCode: 400,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Content-Type': 'application/json',
        } as Record<string, string>,
        body: JSON.stringify({ error: 'Missing path parameter' }),
      };
    }

    // Construct public ID for Cloudinary
    const publicId = `cms-data/${path.replace('.json', '')}`;

    try {
      // Get the file from Cloudinary
      const result = await cloudinary.api.resource(publicId, {
        resource_type: 'raw',
      });

      // Fetch the actual file content
      const response = await fetch(result.secure_url);
      const jsonData = await response.text();

      // Parse and return the JSON data
      const data = JSON.parse(jsonData);

      return {
        statusCode: 200,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Content-Type': 'application/json',
        } as Record<string, string>,
        body: JSON.stringify(data),
      };
    } catch (cloudinaryError) {
      // File doesn't exist, return 404
      return {
        statusCode: 404,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Content-Type': 'application/json',
        } as Record<string, string>,
        body: JSON.stringify({ error: 'Page data not found' }),
      };
    }
  } catch (error) {
    console.error('Error loading page data:', error);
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
