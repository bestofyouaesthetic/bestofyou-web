#!/bin/bash

# Replace all Cloudinary URLs with local paths in all TypeScript files

# Botox treatments
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/botox/gesichtsverschmaelerung/gesichtsverschmaelerung_2.webp|/webp-gen/downloaded/gesichtsverschmaelerung_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/botox/gummysmile/gummysmile_2.webp|/webp-gen/downloaded/gummysmile_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/botox/lipflip/lipflip_2.webp|/webp-gen/downloaded/lipflip_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/botox/microbotox/microbotox_2.webp|/webp-gen/downloaded/microbotox_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/botox/migraenebehandlung/migraenebehandlung_2.webp|/webp-gen/downloaded/migraenebehandlung_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/botox/mundwinkelanheben/mundwinkelanheben_2.webp|/webp-gen/downloaded/mundwinkelanheben_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/botox/nasenspitzeanheben/nasenspitzeanheben_2.webp|/webp-gen/downloaded/nasenspitzeanheben_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/botox/zaehneknirschenbehandlung/zaehneknirschenbehandlung_2.webp|/webp-gen/downloaded/zaehneknirschenbehandlung_2.webp|g' {} \;

# Hyaluron treatments
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/hyaluron/hyaluronidase/hyaluronidase_2.webp|/webp-gen/downloaded/hyaluronidase_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/hyaluron/russianlipps/russianlipps_2.webp|/webp-gen/downloaded/russianlipps_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/hyaluron/traenenrinne/traenenrinne_2.webp|/webp-gen/downloaded/traenenrinne_2.webp|g' {} \;

# Biostimulatoren treatments
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/biostimulatoren/skinbooster/skinbooster_2.webp|/webp-gen/downloaded/skinbooster_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/biostimulatoren/polynukleotide/polynukleotide_2.webp|/webp-gen/downloaded/polynukleotide_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/biostimulatoren/prpbehandlung/prpbehandlung_2.webp|/webp-gen/downloaded/prpbehandlung_2.webp|g' {} \;

# Anti-aging treatments
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/anti-aging/sonnengeschaedigtehaut/sonnengeschaedigtehaut_2.webp|/webp-gen/downloaded/sonnengeschaedigtehaut_2.webp|g' {} \;

echo "All Cloudinary URLs have been replaced with local paths!"
