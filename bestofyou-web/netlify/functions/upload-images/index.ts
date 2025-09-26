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

    // Define home treatment card keys (exact MenuKey values from menu.ts)
    const homeTreatmentCardKeys = [
      'botox',
      'hyaluron',
      'antiAging',
      'biostimulatoren',
      'bodyshaping',
      'personalBeratung',
    ];

    // Check if this is a home treatment card
    const isHomeTreatmentCard = homeTreatmentCardKeys.includes(treatmentKey);

    console.log('🔍 DETAILED UPLOAD DEBUG:', {
      treatmentKey: `"${treatmentKey}"`,
      treatmentKeyType: typeof treatmentKey,
      treatmentKeyLength: treatmentKey.length,
      category: `"${category}"`,
      isHomeTreatmentCard,
      homeTreatmentCardKeys,
      includesCheck: homeTreatmentCardKeys.includes(treatmentKey),
      exactMatchAntiAging: treatmentKey === 'antiAging',
      exactMatchPersonalBeratung: treatmentKey === 'personalBeratung',
      charCodes: treatmentKey.split('').map(c => c.charCodeAt(0)),
    });

    // Create folder path for Cloudinary
    const isCategory = category === routeFolderName;

    let folderPath: string;
    let isForcedHomeCard = false;

    // Check if this is a category page upload (treatmentKey === category)
    // This happens when uploading to /behandlungen/botox/ (category page)
    if (treatmentKey === category) {
      // This is a category page upload, use behandlungen path
      folderPath = `behandlungen/${category}`;
      console.log('✅ Using category page path:', folderPath);
    } else if (isHomeTreatmentCard) {
      // This is a home treatment card upload
      folderPath = treatmentKey.toLowerCase();
      isForcedHomeCard = true;
      console.log('✅ Using home treatment card path:', folderPath);
    } else {
      // This is a regular treatment page upload
      folderPath = isCategory
        ? `behandlungen/${category}`
        : `behandlungen/${category}/${routeFolderName}`;
      console.log('✅ Using regular behandlungen path:', folderPath);
    }

    console.log('🚀 FINAL PATH DECISION:', {
      treatmentKey,
      category,
      isCategory,
      isHomeTreatmentCard,
      isForcedHomeCard,
      folderPath,
    });

    console.log('📁 Folder path:', folderPath);

    // Process image and always convert to WebP for consistency and smaller file sizes
    const imageBuffer = Buffer.from(imageData, 'base64');

    // Always convert to WebP for consistent naming and better compression
    // Keep original dimensions, only convert format
    const processedBuffer = await sharp(imageBuffer)
      .webp({
        quality: 85,
        effort: 6,
      })
      .toBuffer();

    const mimeType = 'image/webp';

    // Convert processed buffer back to base64 for Cloudinary
    const processedBase64 = processedBuffer.toString('base64');

    // Upload to Cloudinary using WebP format and ensure lowercase naming
    // Generate WebP filename based on upload type
    let webpFileName: string;
    let publicId: string;

    if (isForcedHomeCard) {
      // Home treatment cards use _home_card_2.webp naming
      if (treatmentKey === 'personalBeratung') {
        webpFileName = 'consultation_home_card_2.webp';
        publicId = 'consultation_home_card_2';
      } else if (treatmentKey === 'antiAging') {
        webpFileName = 'antiaging_home_card_2.webp';
        publicId = 'antiaging_home_card_2';
      } else {
        // Convert to lowercase for filename
        const lowerKey = treatmentKey.toLowerCase();
        webpFileName = `${lowerKey}_home_card_2.webp`;
        publicId = `${lowerKey}_home_card_2`;
      }
      console.log('✅ Using home treatment card filename:', webpFileName);
    } else if (treatmentKey === category) {
      // Category page upload (e.g., /behandlungen/botox/) - use simple naming
      const lowerKey = treatmentKey.toLowerCase();
      webpFileName = `${lowerKey}.webp`;
      publicId = lowerKey;
      console.log('✅ Using category page filename:', webpFileName);
    } else {
      // Regular treatment page upload
      webpFileName = `${routeFolderName}_2.webp`;
      publicId = `${routeFolderName}_2`;
      console.log('✅ Using regular behandlungen filename:', webpFileName);
    }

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
        'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
        'Access-Control-Allow-Methods': 'POST, OPTIONS, GET',
        'Access-Control-Max-Age': '86400',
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
