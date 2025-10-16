#!/bin/bash

# Replace all remaining Cloudinary URLs with local paths

# Botox treatments
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/botox/zornesfalte/zornesfalte_2.webp|/webp-gen/downloaded/zornesfalte_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/botox/schwitzenbehandlung/schwitzenbehandlung_2.webp|/webp-gen/downloaded/schwitzenbehandlung_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/botox/kraehenfuesse/kraehenfuesse_2.webp|/webp-gen/downloaded/kraehenfuesse_2.webp|g' {} \;

# Hyaluron treatments
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/hyaluron/nasenkorrektur/nasenkorrektur_2.webp|/webp-gen/downloaded/nasenkorrektur_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/hyaluron/nasolabialfalte/nasolabialfalte_2.webp|/webp-gen/downloaded/nasolabialfalte_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/hyaluron/jawlinecontouring/jawlinecontouring_2.webp|/webp-gen/downloaded/jawlinecontouring_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/hyaluron/mundfalten/mundfalten_2.webp|/webp-gen/downloaded/mundfalten_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/hyaluron/vlift/vlift_2.webp|/webp-gen/downloaded/vlift_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/hyaluron/wangenaufbau/wangenaufbau_2.webp|/webp-gen/downloaded/wangenaufbau_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/hyaluron/kinnaufbau/kinnaufbau_2.webp|/webp-gen/downloaded/kinnaufbau_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/hyaluron/lippenaufspritzen/lippenaufspritzen_2.webp|/webp-gen/downloaded/lippenaufspritzen_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/hyaluron/marionettenfalten/marionettenfalten_2.webp|/webp-gen/downloaded/marionettenfalten_2.webp|g' {} \;

# Biostimulatoren treatments
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/biostimulatoren/radiesse/radiesse_2.webp|/webp-gen/downloaded/radiesse_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/biostimulatoren/sculptra/sculptra_2.webp|/webp-gen/downloaded/sculptra_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/biostimulatoren/profhilo/profhilo_2.webp|/webp-gen/downloaded/profhilo_2.webp|g' {} \;

# Bodyshaping treatments
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/bodyshaping/lipolyse/lipolyse_2.webp|/webp-gen/downloaded/lipolyse_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/bodyshaping/abnehmespritze/abnehmespritze_2.webp|/webp-gen/downloaded/abnehmespritze_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/bodyshaping/sculptrabody/sculptrabody_2.webp|/webp-gen/downloaded/sculptrabody_2.webp|g' {} \;

# Anti-aging treatments
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/anti-aging/handverjuengung/handverjuengung_2.webp|/webp-gen/downloaded/handverjuengung_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/anti-aging/dekolleteverjuengung/dekolleteverjuengung_2.webp|/webp-gen/downloaded/dekolleteverjuengung_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/anti-aging/halsstraffung/halsstraffung_2.webp|/webp-gen/downloaded/halsstraffung_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/anti-aging/prpbehandlungantiaging/prpbehandlungantiaging_2.webp|/webp-gen/downloaded/prpbehandlungantiaging_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/anti-aging/fadenlifting/fadenlifting_2.webp|/webp-gen/downloaded/fadenlifting_2.webp|g' {} \;
find src -name "*.tsx" -type f -exec sed -i '' 's|https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/anti-aging/mesotherapie/mesotherapie_2.webp|/webp-gen/downloaded/mesotherapie_2.webp|g' {} \;

echo "All remaining Cloudinary URLs have been replaced with local paths!"
