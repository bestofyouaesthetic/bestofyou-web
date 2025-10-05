# Treatment Pages Enhancement TODO List

## 🎯 **Objective**
Convert all remaining treatment pages to use the modular data system with `TreatmentPageLayout` component and centralized content in `src/data/treatment-pages.ts`.

## ✅ **Already Completed (8/42)**
- ✅ `botox-stirnfalten` - Enhanced with modular data
- ✅ `botox-kraehenfuesse` - Enhanced with modular data  
- ✅ `botox-zornesfalte` - Enhanced with modular data
- ✅ `hyaluron-lippenaufspritzen` - Enhanced with modular data
- ✅ `hyaluron-marionettenfalten` - Enhanced with modular data
- ✅ `hyaluron-nasolabialfalte` - Enhanced with modular data
- ✅ `biostimulatoren-profhilo` - Enhanced with modular data
- ✅ `bodyshaping-lipolyse` - Enhanced with modular data

## 📋 **Remaining Tasks (31 pages)**

### **Botox Treatments (13 remaining)**
- [ ] `botox-augenbrauenlifting` - Augenbrauenlifting
- [ ] `botox-bunnylines` - Bunny Lines / Nasenfalten
- [ ] `botox-gesichtsverschmaelerung` - Gesichtsverschmälerung
- [ ] `botox-gummysmile` - Gummy Smile
- [ ] `botox-halsfalten` - Halsfalten
- [ ] `botox-hyperhidrose` - Hyperhidrose
- [ ] `botox-lipflip` - Lip Flip
- [ ] `botox-masseter` - Masseter
- [ ] `botox-microbotox` - Micro Botox
- [ ] `botox-migraene` - Migräne
- [ ] `botox-migraenebehandlung` - Migränebehandlung
- [ ] `botox-mundwinkelanheben` - Mundwinkelanheben
- [ ] `botox-nasenspitzeanheben` - Nasenspitzeanheben
- [ ] `botox-schwitzenbehandlung` - Schwitzenbehandlung
- [ ] `botox-zaehneknirschenbehandlung` - Zähneknirschenbehandlung

### **Hyaluron Treatments (5 remaining)**
- [ ] `hyaluron-hyaluronidase` - Hyaluronidase
- [ ] `hyaluron-jawlinecontouring` - Jawline Contouring
- [ ] `hyaluron-kinnaufbau` - Kinnaufbau
- [ ] `hyaluron-mundfalten` - Mundfalten
- [ ] `hyaluron-nasenkorrektur` - Nasenkorrektur
- [ ] `hyaluron-russianlipps` - Russian Lipps
- [ ] `hyaluron-traenenrinne` - Tränenrinne
- [ ] `hyaluron-vlift` - V-Lift
- [ ] `hyaluron-wangenaufbau` - Wangenaufbau

### **Biostimulatoren Treatments (4 remaining)**
- [ ] `biostimulatoren-polynukleotide` - Polynukleotide
- [ ] `biostimulatoren-prpbehandlung` - PRP-Behandlung
- [ ] `biostimulatoren-radiesse` - Radiesse
- [ ] `biostimulatoren-sculptra` - Sculptra
- [ ] `biostimulatoren-skinbooster` - Skinbooster

### **Anti-Aging Treatments (6 remaining)**
- [ ] `anti-aging-dekolleteverjuengung` - Décolletéverjüngung
- [ ] `anti-aging-fadenlifting` - Fadenlifting
- [ ] `anti-aging-halsstraffung` - Halsstraffung
- [ ] `anti-aging-handverjuengung` - Handverjüngung
- [ ] `anti-aging-mesotherapie` - Mesotherapie
- [ ] `anti-aging-prpbehandlungantiaging` - PRP-Behandlung Anti-Aging
- [ ] `anti-aging-sonnengeschaedigtehaut` - Sonnengeschädigte Haut

### **Bodyshaping Treatments (1 remaining)**
- [ ] `bodyshaping-abnehmespritze` - Abnehmespritze
- [ ] `bodyshaping-sculptrabody` - Sculptra Body

## 🔧 **Process for Each Page**

### **Step 1: Add Data Entry**
Add treatment data to `src/data/treatment-pages.ts` with complete structure:
```typescript
'treatment-key': {
  hero: { title, description, categoryBadge, bgColor, cta },
  overview: { title, text },
  howItWorks: { title, text },
  keyInfo: { anwendungsgebiete, behandlungsdauer, betäubung, nachsorge, gesellschaftsfähigkeit, kosten },
  benefits: { title, text },
  faq: { title, subtitle, items[] },
  cta: { title, description, primaryButton, secondaryButton }
}
```

### **Step 2: Update Page Component**
Replace existing page content with:
```tsx
import TreatmentPageLayout from '@/components/TreatmentPageLayout';
import { getTreatmentPageData } from '@/data/treatment-pages';

export default async function TreatmentPage({ params }: TreatmentPageProps) {
  const { lang } = await params;
  const pageData = getTreatmentPageData('treatment-key');

  return (
    <TreatmentPageLayout
      lang={lang}
      pageData={pageData}
      imageSrc="/path/to/image.webp"
      imageAlt="Treatment description"
    />
  );
}
```

### **Step 3: Test & Verify**
- [ ] Page loads correctly
- [ ] All content displays properly
- [ ] Images load correctly
- [ ] Links work properly
- [ ] No build errors

## 📊 **Progress Tracking**
- **Total Pages**: 39
- **Completed**: 8 (21%)
- **Remaining**: 31 (79%)

## 🎯 **Priority Order (Suggested)**
1. **High Priority**: Most popular treatments (Botox treatments)
2. **Medium Priority**: Hyaluron treatments
3. **Lower Priority**: Biostimulatoren, Anti-Aging, Bodyshaping

## 📝 **Notes**
- All pages should follow the same structure for consistency
- Use appropriate images from `/webp-gen/` folder
- Ensure all German medical terminology is accurate
- Test build after each batch of conversions
- Update this file as progress is made

---
*Last Updated: $(date)*
*Status: 8/39 completed (21%)*
