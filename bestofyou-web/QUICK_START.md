# 🚀 Quick Start Guide - Vercel Migration

## ⏱️ **5-Minute Setup**

### 1️⃣ Get Supabase Keys (2 minutes)

Visit: https://supabase.com/dashboard/project/uhibhvkyralywbqnsyba/settings/api

Copy 3 things:
- ✅ Project URL
- ✅ anon public key
- ✅ service_role secret key

### 2️⃣ Get Mailjet Keys (2 minutes)

**If you have Mailjet account:**
- Visit: https://app.mailjet.com/account/apikeys
- Copy API Key + Secret Key

**If you DON'T have Mailjet:**
- Sign up: https://www.mailjet.de/signup
- Verify email
- Get keys from: https://app.mailjet.com/account/apikeys

### 3️⃣ Create .env.local (1 minute)

Create file in project root:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://uhibhvkyralywbqnsyba.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=paste_your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=paste_your_service_role_key_here

# Mailjet
MAILJET_API_KEY=paste_your_api_key_here
MAILJET_SECRET_KEY=paste_your_secret_key_here
FROM_EMAIL=info@bestofyou-aesthetic.de
GBR_NOTIFICATION_EMAIL=info@bestofyou-aesthetic.de
```

### 4️⃣ Setup Database (30 seconds)

1. Go to: https://supabase.com/dashboard/project/uhibhvkyralywbqnsyba/sql/new
2. Copy entire `supabase-schema.sql` file
3. Paste and click "Run"

### 5️⃣ Test! (30 seconds)

```bash
yarn dev
```

Visit: http://localhost:3000/dashboard/formulare/patientenaufnahmebogen

Fill out form and submit!

---

## ✅ **That's It!**

You now have:
- ✅ GDPR-compliant patient form
- ✅ Canvas signatures
- ✅ EU database storage
- ✅ German email service
- ✅ Automatic notifications

---

## 🆘 **Problems?**

### "Missing API key" errors
→ Check `.env.local` file exists and has all keys  
→ Restart dev server: `Ctrl+C` then `yarn dev`

### "Database error"
→ Run the SQL schema in Supabase

### "Email not sending"
→ Verify Mailjet domain at: https://app.mailjet.com/account/sender

---

## 📚 **More Details**

- **Full guide:** See `MIGRATION_SUMMARY.md`
- **Supabase setup:** See `SUPABASE_SETUP.md`
- **Mailjet setup:** See `MAILJET_SETUP.md`
- **Deployment:** See `VERCEL_MIGRATION.md`

