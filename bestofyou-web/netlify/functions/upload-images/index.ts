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

    // Create the target directory path
    const targetDir = join(process.cwd(), 'public', 'behandlungen', category, treatmentKey);

    // Ensure directory exists
    if (!existsSync(targetDir)) {
      await mkdir(targetDir, { recursive: true });
    }

    // Generate filename based on treatment and image number
    const fileExtension = fileName.split('.').pop() || 'webp';
    const targetFileName = `${treatmentKey}_${imageNumber}.${fileExtension}`;
    const targetPath = join(targetDir, targetFileName);

    // Convert base64 to buffer and write file
    const imageBuffer = Buffer.from(imageData, 'base64');
    await writeFile(targetPath, imageBuffer);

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
        message: 'Image uploaded successfully',
        filePath: `/behandlungen/${category}/${treatmentKey}/${targetFileName}`,
        fileName: targetFileName,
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
