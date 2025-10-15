# Supabase Setup Guide

## Project Information
- **Project ID:** uhibhvkyralywbqnsyba
- **Dashboard:** https://supabase.com/dashboard/project/uhibhvkyralywbqnsyba
- **Region:** Europe (Frankfurt) - GDPR compliant

---

## Step 1: Get API Keys (NOT the access token!)

### Go to API Settings:
🔗 https://supabase.com/dashboard/project/uhibhvkyralywbqnsyba/settings/api

You'll see three sections:

### 1. **Project URL**
```
https://uhibhvkyralywbqnsyba.supabase.co
```
→ Copy this for `NEXT_PUBLIC_SUPABASE_URL`

### 2. **Project API Keys**

#### **anon public** key
- Looks like: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` (very long)
- Click "Copy" button
- → This is your `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- ✅ Safe to expose in browser

#### **service_role** key  
- Also looks like: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` (very long)
- Click "Reveal" first, then "Copy"
- → This is your `SUPABASE_SERVICE_ROLE_KEY`
- ⚠️ **KEEP SECRET!** Never expose to browser

---

## Step 2: Create Database Tables

### Go to SQL Editor:
🔗 https://supabase.com/dashboard/project/uhibhvkyralywbqnsyba/sql/new

1. Click **"New Query"**
2. Copy the entire contents of `supabase-schema.sql` from this project
3. Paste into the SQL editor
4. Click **"Run"** or press `Cmd+Enter`

### Verify Tables Created:
Run this query to check:
```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('patient_forms', 'patient_forms_audit_log');
```

You should see 2 tables listed.

---

## Step 3: Configure Row Level Security (RLS)

RLS is automatically enabled by the schema. To verify:

### Go to Table Editor:
🔗 https://supabase.com/dashboard/project/uhibhvkyralywbqnsyba/editor

1. Click on **patient_forms** table
2. Click **"RLS"** tab (or shield icon)
3. You should see:
   - ✅ RLS is enabled
   - Policy: "Service role has full access"
   - Policy: "No public access"

This ensures:
- ✅ Data can only be accessed through your API routes (server-side)
- ✅ No direct client access to patient data
- ✅ GDPR compliant access control

---

## Step 4: Test Database Connection

### Option 1: Via SQL Editor
```sql
-- Insert a test record
INSERT INTO patient_forms (
  nachname, vorname, geburtsdatum, strasse, plz, ort, telefon,
  datenschutz_accepted, datenschutz_signature
) VALUES (
  'Test', 'Patient', '1990-01-01', 'Teststraße 1', '12345', 'Teststadt', '0123456789',
  true, 'data:image/png;base64,test'
);

-- Query to verify
SELECT id, nachname, vorname, submitted_at FROM patient_forms;

-- Clean up test data
DELETE FROM patient_forms WHERE nachname = 'Test' AND vorname = 'Patient';
```

### Option 2: Via Your App (Recommended)
1. Run `yarn dev`
2. Go to: http://localhost:3000/dashboard/formulare/patientenaufnahmebogen
3. Fill out the form and submit
4. Check Supabase Table Editor to see the data

---

## What Each Key Does

| Variable | Purpose | Where Used | Secret? |
|----------|---------|-----------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | Project endpoint | Frontend + Backend | No |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Client authentication | Frontend | No (public) |
| `SUPABASE_SERVICE_ROLE_KEY` | Admin authentication | Backend API routes only | ⚠️ YES! |

---

## GDPR Compliance Features

### Automatic Features:
✅ **Data retention:** 10 years (German medical records law)
✅ **Audit logging:** All access tracked
✅ **Soft delete:** `deleted_at` field for GDPR Article 17
✅ **Encryption:** At rest and in transit
✅ **EU servers:** Data never leaves Frankfurt
✅ **Row Level Security:** Fine-grained access control

### Manual Requirements:
- [ ] Sign DPA with Supabase (available in dashboard)
- [ ] Document in your privacy policy
- [ ] Set up backup retention policy
- [ ] Configure email notifications for data access

---

## Troubleshooting

### "Missing API key" error
- Check `.env.local` file exists
- Restart dev server after creating `.env.local`
- Ensure no typos in variable names

### "Database connection failed"
- Verify project URL is correct
- Check keys are copied completely (very long strings)
- Ensure RLS policies are created (run schema.sql)

### "Permission denied" errors
- Service role key needed for admin operations
- Anon key respects RLS policies (limited access)
- Check policies in Supabase dashboard

---

## Required Environment Variables in .env.local

### Minimum Required for Patient Form:
```bash
# Supabase (get from link above)
NEXT_PUBLIC_SUPABASE_URL=https://uhibhvkyralywbqnsyba.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ... (your anon key)
SUPABASE_SERVICE_ROLE_KEY=eyJ... (your service role key)

# Mailjet (DSGVO-compliant, German company)
# Get these from: https://app.mailjet.com/account/apikeys
MAILJET_API_KEY=your_api_key_here
MAILJET_SECRET_KEY=your_secret_key_here
FROM_EMAIL=info@bestofyou-aesthetic.de
REPLY_TO_EMAIL=info@bestofyou-aesthetic.de
GBR_NOTIFICATION_EMAIL=info@bestofyou-aesthetic.de
```

That's all you need! No other dependencies required.

---

## Next Steps

1. ✅ Get API keys from Supabase
2. ✅ Add to `.env.local` 
3. ✅ Add MAILJET_API_KEY and MAILJET_SECRET_KEY to `.env.local`
4. ⏳ Run SQL schema in Supabase
5. ⏳ Restart dev server (`yarn dev`)
6. ⏳ Test form submission locally
7. ⏳ Add environment variables to Vercel
8. ⏳ Deploy to Vercel

---

## Support Links

- **API Settings:** https://supabase.com/dashboard/project/uhibhvkyralywbqnsyba/settings/api
- **SQL Editor:** https://supabase.com/dashboard/project/uhibhvkyralywbqnsyba/sql
- **Table Editor:** https://supabase.com/dashboard/project/uhibhvkyralywbqnsyba/editor
- **Logs:** https://supabase.com/dashboard/project/uhibhvkyralywbqnsyba/logs/explorer
- **Documentation:** https://supabase.com/docs

