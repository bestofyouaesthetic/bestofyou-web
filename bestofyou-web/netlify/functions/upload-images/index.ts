import { Handler } from '@netlify/functions';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { existsSync } from 'fs';

interface UploadRequest {
  treatmentKey: string;
  category: string;
  imageType: 'input' | 'result';
  imageNumber: number;
  imageData: string; // base64 encoded image
  fileName: string;
}

const handler: Handler = async event => {
  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  try {
    const { treatmentKey, category, imageType, imageNumber, imageData, fileName }: UploadRequest =
      JSON.parse(event.body || '{}');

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

    // For Netlify, we need to use a different approach
    // The public directory is not writable from serverless functions
    // We'll return the image data and let the client handle storage

    // Generate filename based on treatment and image number
    const fileExtension = fileName.split('.').pop() || 'webp';
    const targetFileName = `${treatmentKey}_${imageNumber}.${fileExtension}`;

    // Convert base64 to buffer for processing
    const imageBuffer = Buffer.from(imageData, 'base64');

    // For now, we'll return success with the file info
    // In a production setup, you'd want to use a cloud storage service like S3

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
        message: 'Image processed successfully (Note: File not saved to server)',
        filePath: `/behandlungen/${category}/${treatmentKey}/${targetFileName}`,
        fileName: targetFileName,
        note: 'In production, integrate with cloud storage (S3, etc.) for file persistence',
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
