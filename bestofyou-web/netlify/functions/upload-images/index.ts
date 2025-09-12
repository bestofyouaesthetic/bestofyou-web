import { Handler } from '@netlify/functions';
import { v2 as cloudinary } from 'cloudinary';
import sharp from 'sharp';

interface UploadRequest {
  treatmentKey: string;
  category: string;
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
    const { treatmentKey, category, imageData, fileName }: UploadRequest = JSON.parse(
      event.body || '{}'
    );

    // Validate required fields
    if (!treatmentKey || !category || !imageData || !fileName) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Missing required fields' }),
      };
    }

    // Get route folder name for path generation
    const routeFolderName = getRouteFolderName(treatmentKey);

    console.log('🔍 Upload debug:', {
      treatmentKey,
      category,
      routeFolderName,
      isCategory: category === routeFolderName,
    });

    // Use the filename provided by the frontend (already validated and corrected)
    // Frontend handles the naming convention and ensures proper lowercase formatting

    // Create folder path for Cloudinary (matching Next.js route structure)
    // For categories, use only the category name. For treatments, use category/treatment
    const isCategory = category === routeFolderName;
    const folderPath = isCategory
      ? `behandlungen/${category}`
      : `behandlungen/${category}/${routeFolderName}`;

    console.log('📁 Folder path:', folderPath);

    // Process image and always convert to WebP for consistency and smaller file sizes
    const imageBuffer = Buffer.from(imageData, 'base64');

    // Always convert to WebP for consistent naming and better compression
    const processedBuffer = await sharp(imageBuffer)
      .resize(300, 300, {
        fit: 'cover',
        position: 'center',
      })
      .webp({
        quality: 85,
        effort: 6,
      })
      .toBuffer();

    const mimeType = 'image/webp';

    // Convert processed buffer back to base64 for Cloudinary
    const processedBase64 = processedBuffer.toString('base64');

    // Upload to Cloudinary using WebP format and ensure lowercase naming
    // Generate WebP filename: treatmentname_2.webp (only _2.webp is used now)
    const webpFileName = `${routeFolderName}_2.webp`;
    const publicId = `${routeFolderName}_2`; // Remove extension for public_id

    const uploadResult = await cloudinary.uploader.upload(
      `data:${mimeType};base64,${processedBase64}`,
      {
        folder: folderPath,
        public_id: publicId,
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
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
      } as Record<string, string>,
      body: JSON.stringify({
        success: true,
        message: 'Image uploaded successfully to Cloudinary! ✅',
        filePath: uploadResult.secure_url,
        fileName: webpFileName,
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
