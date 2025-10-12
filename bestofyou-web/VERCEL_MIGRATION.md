# Vercel Migration Guide

## Overview
This document outlines the migration from Netlify to Vercel for the Best of You Aesthetics website.

## Date
October 12, 2025

## Branch
`vercel-migration`

---

## Supabase Configuration

### Project Details
- **Project URL:** https://supabase.com/dashboard/project/uhibhvkyralywbqnsyba
- **Project ID:** uhibhvkyralywbqnsyba
- **Region:** EU (Frankfurt, Germany) - GDPR compliant
- **Database:** PostgreSQL with Row Level Security (RLS)

### Environment Variables Required

Create these in your Vercel project settings:

```bash
# Supabase (EU - Frankfurt)
NEXT_PUBLIC_SUPABASE_URL=https://uhibhvkyralywbqnsyba.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

# Mailjet (DSGVO-compliant, German company)
MAILJET_API_KEY=your_mailjet_api_key_here
MAILJET_SECRET_KEY=your_mailjet_secret_key_here
FROM_EMAIL=info@bestofyou-aesthetic.de
REPLY_TO_EMAIL=info@bestofyou-aesthetic.de
GBR_NOTIFICATION_EMAIL=info@bestofyou-aesthetic.de

# Site URL
NEXT_PUBLIC_SITE_URL=https://bestofyou-aesthetic.de
```

### Finding Your Supabase Keys

1. Go to: https://supabase.com/dashboard/project/uhibhvkyralywbqnsyba/settings/api
2. Copy:
   - **URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** key → `SUPABASE_SERVICE_ROLE_KEY` (⚠️ Keep secret!)

---

## Database Setup

### 1. Run the Schema SQL

Go to: https://supabase.com/dashboard/project/uhibhvkyralywbqnsyba/editor

Execute the SQL from `supabase-schema.sql` file to create:
- `patient_forms` table
- `patient_forms_audit_log` table
- Row Level Security policies
- Triggers for auto-timestamps
- Data retention automation (10 years for medical records)

### 2. Verify Tables

After running the schema, verify:
```sql
SELECT * FROM patient_forms LIMIT 1;
SELECT * FROM patient_forms_audit_log LIMIT 1;
```

---

## Migration Completed

### ✅ Migrated Components

#### 1. **Netlify Functions → Vercel API Routes**
- `netlify/functions/send-email/` → `src/app/api/send-email/route.ts`
- `netlify/functions/form-notification/` → `src/app/api/form-notification/route.ts`
- ~~`netlify/functions/upload-image/`~~ → **REMOVED** (not used programmatically)
- **New:** `src/app/api/submit-patient-form/route.ts` (with Supabase)

#### 2. **Netlify Edge Functions → Vercel Middleware**
- `netlify/edge-functions/geo-restrict.js` → `middleware.ts`

#### 3. **Configuration**
- `netlify.toml` headers → `next.config.js` headers
- Build config → `vercel.json`
- Static export removed (enables API routes)

#### 4. **Database Integration**
- Supabase client setup in `src/lib/supabase.ts`
- Patient form submissions now saved to PostgreSQL
- Full GDPR compliance with audit logs

### ✅ New Features

#### Patient Form System
- **Real canvas signatures** (touch-enabled)
- **Supabase storage** in EU servers
- **Email notifications** to practice
- **Audit trail** for GDPR compliance
- **Automatic data retention** (10-year deletion)
- **Soft delete** support

---

## Deployment Steps

### 1. Create Vercel Project
```bash
# Install Vercel CLI (if not already installed)
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel
```

### 2. Configure Environment Variables
In Vercel dashboard, add all environment variables from above.

### 3. Set Production Domain
- Go to Vercel project settings
- Add domain: `bestofyou-aesthetic.de`
- Update DNS records as instructed

### 4. Enable Vercel Analytics (Optional)
- Web Analytics for performance monitoring
- Speed Insights for Core Web Vitals

---

## GDPR Compliance Features

### Database (Supabase)
✅ EU servers (Frankfurt)
✅ Row Level Security (RLS)
✅ Audit logging
✅ Automatic retention policies
✅ Soft delete support
✅ Data encryption at rest
✅ Data Processing Agreement (DPA) available

### Application
✅ Geo-restriction (EU only via middleware)
✅ Security headers
✅ No data to US servers
✅ Consent tracking with signatures
✅ Timestamp verification
✅ Right to deletion support

---

## Testing Checklist

Before going live:

- [ ] Test VIP form submission
- [ ] Test contact form
- [ ] Test patient intake form
- [ ] Verify emails are sent
- [ ] Check Supabase data is saved correctly
- [ ] Test geo-restriction
- [ ] Verify security headers
- [ ] Test on mobile/tablet (signature drawing)
- [ ] Test form validation
- [ ] Check error handling

---

## Rollback Plan

If issues occur:
1. Switch DNS back to Netlify
2. Revert to `oct` branch
3. Netlify functions still exist and functional

---

## Support & Documentation

- **Vercel Docs:** https://vercel.com/docs
- **Supabase Docs:** https://supabase.com/docs
- **Next.js API Routes:** https://nextjs.org/docs/app/building-your-application/routing/route-handlers
- **Vercel Edge Middleware:** https://vercel.com/docs/functions/edge-middleware

---

## Notes

- **No more static export:** Vercel deployment is dynamic to support API routes
- **Serverless functions:** Auto-scale, no cold starts on paid plans
- **Edge network:** Global CDN with EU-first routing
- **Database:** Supabase PostgreSQL with automatic backups

