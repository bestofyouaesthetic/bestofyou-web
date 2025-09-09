# Upload URL Configuration

The image upload functionality now supports dynamic URL configuration for testing different environments from localhost.

## Configuration Methods

### 1. URL Query Parameter (Highest Priority)
Add `?uploadUrl=<URL>` to the images page URL to test with different environments:

**Examples:**
```
# Test with staging environment
http://localhost:3000/de/images?uploadUrl=https://staging--bestofyou-aesthetic.netlify.app/.netlify/functions/upload-images

# Test with production environment
http://localhost:3000/de/images?uploadUrl=https://newlook--bestofyou-aesthetic.netlify.app/.netlify/functions/upload-images

# Test with main branch
http://localhost:3000/de/images?uploadUrl=https://main--bestofyou-aesthetic.netlify.app/.netlify/functions/upload-images
```

### 2. Environment Variable (Medium Priority)
Create a `.env.local` file in the project root with:

```bash
# For testing with specific deployed environment
NEXT_PUBLIC_UPLOAD_URL=https://newlook--bestofyou-aesthetic.netlify.app/.netlify/functions/upload-images

# For localhost development (if you have local Netlify functions)
NEXT_PUBLIC_UPLOAD_URL=http://localhost:3000/.netlify/functions/upload-images
```

### 3. Default Behavior (Lowest Priority)
If no custom URL is provided, the system uses the current origin:
- **Production**: `https://your-domain.com/.netlify/functions/upload-images`
- **Localhost**: `http://localhost:3000/.netlify/functions/upload-images`

## Usage Examples

### Testing Different Environments from Localhost

1. **Test with staging:**
   ```
   http://localhost:3000/de/images?uploadUrl=https://staging--bestofyou-aesthetic.netlify.app/.netlify/functions/upload-images
   ```

2. **Test with production:**
   ```
   http://localhost:3000/de/images?uploadUrl=https://newlook--bestofyou-aesthetic.netlify.app/.netlify/functions/upload-images
   ```

3. **Test with main branch:**
   ```
   http://localhost:3000/de/images?uploadUrl=https://main--bestofyou-aesthetic.netlify.app/.netlify/functions/upload-images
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
