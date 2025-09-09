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

    // Validate that the uploaded filename matches the expected naming convention
    const expectedFileName = targetFileName;
    if (fileName !== expectedFileName) {
      return {
        statusCode: 400,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Content-Type': 'application/json',
        } as Record<string, string>,
        body: JSON.stringify({
          error: 'Invalid filename',
          details: `Expected filename: ${expectedFileName}, but received: ${fileName}`,
        }),
      };
    }

    // Create folder path for Cloudinary (matching Next.js route structure)
    const folderPath = `behandlungen/${category}/${routeFolderName}`;

    // Convert image to WebP using Sharp
    const imageBuffer = Buffer.from(imageData, 'base64');
    const webpBuffer = await sharp(imageBuffer)
      .resize(600, 600, {
        fit: 'cover',
        position: 'center',
      })
      .webp({
        quality: 85,
        effort: 6,
      })
      .toBuffer();

    // Convert WebP buffer back to base64 for Cloudinary
    const webpBase64 = webpBuffer.toString('base64');

    // Upload to Cloudinary
    const uploadResult = await cloudinary.uploader.upload(`data:image/webp;base64,${webpBase64}`, {
      folder: folderPath,
      public_id: `${routeFolderName}_${imageNumber}`,
      resource_type: 'image',
      format: 'webp',
      quality: 'auto',
      fetch_format: 'auto',
    });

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
        fileName: targetFileName,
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
