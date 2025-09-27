# Upload URL Configuration

The image upload functionality now supports dynamic URL configuration for testing different environments from localhost.

## Authentication

The CMS page requires a valid UUID for access. This prevents unauthorized access to the image management system.

**Required Parameters:**
- `uuid`: Valid UUID for authentication (set via environment variable `NEXT_PUBLIC_IMAGE_MANAGEMENT_UUID`)

## Configuration Methods

### 1. URL Query Parameters (Highest Priority)
Add `?uuid=<UUID>&apiBaseUrl=<BASE_URL>` to the CMS page URL to test with different environments:

**Supported Functions:**
- `upload-image` - Image uploads (used in ImageUploadModal)
- `load-page-data` - Load JSON page data (used in edit pages)
- `save-page-data` - Save JSON page data (used in edit pages)

**Important:** Use `&` (ampersand) to separate multiple parameters, not `?` (question mark).

**Examples:**
```
# Test with staging environment
http://localhost:3000/cms?uuid=YOUR_UUID_HERE&apiBaseUrl=https://staging--bestofyou-aesthetic.netlify.app

# Test with production environment
http://localhost:3000/cms?uuid=YOUR_UUID_HERE&apiBaseUrl=https://bestofyou-aesthetic.de

# Test with oct branch
http://localhost:3000/cms?uuid=YOUR_UUID_HERE&apiBaseUrl=https://oct--bestofyou-aesthetic.netlify.app
```

### 2. Environment Variable (Medium Priority)
Create a `.env.local` file in the project root with:

```bash
# For testing with specific deployed environment
NEXT_PUBLIC_UPLOAD_URL=https://newlook--bestofyou-aesthetic.netlify.app/.netlify/functions/upload-image

# For localhost development (if you have local Netlify functions)
NEXT_PUBLIC_UPLOAD_URL=http://localhost:3000/.netlify/functions/upload-image

# Required UUID for CMS access
NEXT_PUBLIC_IMAGE_MANAGEMENT_UUID=YOUR_UUID_HERE
```

### 3. Default Behavior (Lowest Priority)
If no custom URL is provided, the system uses the current origin:
- **Production**: `https://your-domain.com/.netlify/functions/upload-image`
- **Localhost**: `http://localhost:3000/.netlify/functions/upload-image`

## Usage Examples

### Testing Different Environments from Localhost

1. **Test with staging:**
   ```
   http://localhost:3000/cms?uuid=YOUR_UUID_HERE&apiBaseUrl=https://staging--bestofyou-aesthetic.netlify.app
   ```

2. **Test with production:**
   ```
   http://localhost:3000/cms?uuid=YOUR_UUID_HERE&apiBaseUrl=https://bestofyou-aesthetic.de
   ```

3. **Test with oct branch:**
   ```
   http://localhost:3000/cms?uuid=YOUR_UUID_HERE&apiBaseUrl=https://oct--bestofyou-aesthetic.netlify.app
   ```

### Testing Edit Pages

1. **Edit Botox page with staging:**
   ```
   http://localhost:3000/edit/behandlungen/botox?uuid=YOUR_UUID_HERE&apiBaseUrl=https://staging--bestofyou-aesthetic.netlify.app
   ```

2. **Edit Botox page with production:**
   ```
   http://localhost:3000/edit/behandlungen/botox?uuid=YOUR_UUID_HERE&apiBaseUrl=https://bestofyou-aesthetic.de
   ```

### Debugging
Check the browser console to see which URL is being used:
- "Using custom upload URL from query param: ..."
- "Using upload URL from environment variable: ..."
- "Using default upload URL: ..."

## Benefits

- ✅ **Easy testing** - Switch between environments without code changes
- ✅ **Flexible deployment** - Test different branches/versions
- ✅ **No hardcoded URLs** - Environment-specific configuration
- ✅ **Debugging support** - Console logs show which URL is used
- ✅ **Fallback support** - Always works with sensible defaults
