import { Handler } from '@netlify/functions';
import { v2 as cloudinary } from 'cloudinary';
import sharp from 'sharp';

interface UploadRequest {
  treatmentKey: string;
  category: string;
  imageType: 'input' | 'result';
  imageData: string; // base64 encoded image
  fileName: string;
}

// Map MenuKey to exact route folder names (same as frontend)
const getRouteFolderName = (treatmentKey: string): string => {
  const routeMap: Record<string, string> = {
    // Botox treatments
    augenbrauenlifting: 'augenbrauenlifting',
    migraeneBehandlung: 'migraenebehandlung',
    schwitzenBehandlung: 'schwitzenbehandlung',
    zaehneknirschenBehandlung: 'zaehneknirschenbehandlung',
    bunnyLines: 'bunnylines',
    gesichtsverschmaelerung: 'gesichtsverschmaelerung',
    gummySmile: 'gummysmile',
    kraehenfuesse: 'kraehenfuesse',
    lipFlip: 'lipflip',
    stirnfalten: 'stirnfalten',
    microBotox: 'microbotox',
    mundwinkelAnheben: 'mundwinkelanheben',
    nasenspitzeAnheben: 'nasenspitzeanheben',
    zornesfalte: 'zornesfalte',

    // Hyaluron treatments
    hyaluronidase: 'hyaluronidase',
    jawlineContouring: 'jawlinecontouring',
    kinnaufbau: 'kinnaufbau',
    lippenAufspritzen: 'lippenaufspritzen',
    marionettenfalten: 'marionettenfalten',
    mundfalten: 'mundfalten',
    nasenkorrektur: 'nasenkorrektur',
    russianLipps: 'russianlipps',
    nasolabialfalte: 'nasolabialfalte',
    traenenrinne: 'traenenrinne',
    vLift: 'vlift',
    wangenaufbau: 'wangenaufbau',

    // Biostimulatoren treatments
    polynukleotide: 'polynukleotide',
    prpBehandlung: 'prpbehandlung',
    profhilo: 'profhilo',
    radiesse: 'radiesse',
    sculptra: 'sculptra',
    skinbooster: 'skinbooster',

    // Anti Aging treatments
    prpBehandlungAntiAging: 'prpbehandlungantiaging',
    mesotherapie: 'mesotherapie',
    halsstraffung: 'halsstraffung',
    dekolleteVerjuengung: 'dekolleteverjuengung',
    handverjuengung: 'handverjuengung',
    fadenlifting: 'fadenlifting',
    sonnengeschaedigteHaut: 'sonnengeschaedigtehaut',

    // Bodyshaping treatments
    abnehmespritze: 'abnehmespritze',
    lipolyse: 'lipolyse',
    sculptraBody: 'sculptrabody',
  };

  return routeMap[treatmentKey] || treatmentKey.toLowerCase();
};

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
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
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
    const imageNumber = imageType === 'input' ? '1' : '2';
    const routeFolderName = getRouteFolderName(treatmentKey);
    const targetFileName = `${routeFolderName}_${imageNumber}.webp`;

    // Use the filename provided by the frontend (already validated and corrected)
    // No need to validate filename here since frontend handles the naming convention

    // Create folder path for Cloudinary (matching Next.js route structure)
    const folderPath = `behandlungen/${category}/${routeFolderName}`;

    // Process image while preserving original format using Sharp
    const imageBuffer = Buffer.from(imageData, 'base64');
    const originalExtension = fileName.split('.').pop()?.toLowerCase() || 'webp';

    let processedBuffer: Buffer;
    let mimeType: string;

    if (originalExtension === 'png') {
      processedBuffer = await sharp(imageBuffer)
        .resize(600, 600, {
          fit: 'cover',
          position: 'center',
        })
        .png({
          quality: 85,
          compressionLevel: 9,
        })
        .toBuffer();
      mimeType = 'image/png';
    } else if (originalExtension === 'jpg' || originalExtension === 'jpeg') {
      processedBuffer = await sharp(imageBuffer)
        .resize(600, 600, {
          fit: 'cover',
          position: 'center',
        })
        .jpeg({
          quality: 85,
          progressive: true,
        })
        .toBuffer();
      mimeType = 'image/jpeg';
    } else {
      // Default to WebP for other formats
      processedBuffer = await sharp(imageBuffer)
        .resize(600, 600, {
          fit: 'cover',
          position: 'center',
        })
        .webp({
          quality: 85,
          effort: 6,
        })
        .toBuffer();
      mimeType = 'image/webp';
    }

    // Convert processed buffer back to base64 for Cloudinary
    const processedBase64 = processedBuffer.toString('base64');

    // Upload to Cloudinary using the filename provided by frontend
    const publicId = fileName.replace(`.${originalExtension}`, ''); // Remove extension for public_id
    const uploadResult = await cloudinary.uploader.upload(
      `data:${mimeType};base64,${processedBase64}`,
      {
        folder: folderPath,
        public_id: publicId,
        resource_type: 'image',
        format: originalExtension,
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
      } as Record<string, string>,
      body: JSON.stringify({
        success: true,
        message: 'Image uploaded successfully to Cloudinary! ✅',
        filePath: uploadResult.secure_url,
        fileName: fileName,
        cloudinaryId: uploadResult.public_id,
        folder: folderPath,
      }),
    };
  } catch (error) {
    console.error('Upload error:', error);
    return {
      statusCode: 500,
      headers: {
        'Access-Control-Allow-Origin': '*',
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
