# Feature Toggle System

This project now uses a flexible feature toggle system that allows you to control features from outside the code.

## 🎯 Features Available

### 1. **Prices** (`prices`)
- **Description**: Pricing information and booking
- **Default State**: Disabled (shows modal)
- **Modal Message**: "Unsere Preise werden ab September bekanntgegeben."
- **Fallback URL**: `/preise`

### 2. **Appointment Booking** (`appointment`)
- **Description**: Appointment booking system
- **Default State**: Disabled (shows modal)
- **Modal Message**: "Terminbuchungen werden ab September möglich sein."
- **Fallback URL**: `/fruehbucher`

### 3. **Contact** (`contact`)
- **Description**: Contact information and legal pages
- **Default State**: Disabled with modal
- **Modal**: Shows "coming soon" message when clicked
- **Fallback URL**: `/impressum`

## 🔒 Security

### Admin Panel Protection:
- **Password Protection** required to access `/admin/features`
- **Password**: `boy@2025` (Base64 encoded in source code)
- **Browser Native Prompt**: Uses `prompt()` for password input
- **Session Persistence**: Authentication state saved in localStorage
- **Logout Function**: Secure logout button to clear session

### Security Notes:
- **Client-side Authentication**: This is basic protection for non-critical admin functions
- **Production Recommendation**: Consider implementing server-side authentication for production use
- **Password Storage**: Password is Base64 encoded (not encrypted) - suitable for basic protection
- **Access Control**: Anyone with the password can access the admin panel
- **Simple UX**: No login forms - just a clean password prompt

## 🚀 How to Control Features

### Option 1: Environment Variables (Recommended)

Create a `.env.local` file in your project root:

```bash
# Enable/Disable Features
NEXT_PUBLIC_FEATURE_PRICES_ENABLED=true
NEXT_PUBLIC_FEATURE_APPOINTMENT_ENABLED=true
NEXT_PUBLIC_FEATURE_CONTACT_ENABLED=false

# Custom Modal Messages (Optional)
NEXT_PUBLIC_FEATURE_PRICES_MESSAGE="Custom pricing message here"
NEXT_PUBLIC_FEATURE_APPOINTMENT_MESSAGE="Custom appointment message here"
```

**Values:**
- `true` = Feature enabled (works normally)
- `false` = Feature disabled (shows modal)
- `undefined` = Uses default configuration

### Option 2: Admin Panel

1. **Access**: Navigate to `/admin/features` in your browser
2. **Authentication**: 
   - Password: `boy@2025` (prompted via browser native alert)
3. **Location**: Dedicated admin page with full feature management
4. **Features**: Toggle features on/off in real-time
5. **Save**: Click "Save Changes" to apply changes to localStorage
6. **Security**: Basic password protection using browser native prompts

### Option 3: Code Configuration

Modify `src/config/features.ts`:

```typescript
export const defaultFeatures: FeaturesState = {
  prices: {
    id: 'prices',
    name: 'Preise',
    description: 'Pricing information and booking',
    enabled: true, // Change this to true/false
    showModal: true,
    modalTitle: 'Preise',
    modalMessage: 'Custom message here',
    fallbackUrl: '/preise'
  },
  // ... other features
};
```

## 🔄 Feature States

### When Feature is **Disabled with Modal**:
- Shows as clickable button/link
- Opens modal with custom message when clicked
- No navigation to fallback URL
- User sees "coming soon" information

### When Feature is **Disabled without Modal**:
- Feature is completely hidden
- No visual presence in the UI
- Clean, uncluttered interface

### When Feature is **Enabled**:
- Works normally
- Navigates to fallback URL
- No modal shown

## 📱 Usage Examples

### Current Behavior (Default):
```typescript
// Prices: Disabled → Shows modal
// Appointment: Disabled → Shows modal  
// Contact: Disabled → Shows modal
```

### Live Mode:
```bash
# .env.local
NEXT_PUBLIC_FEATURE_PRICES_ENABLED=true
NEXT_PUBLIC_FEATURE_APPOINTMENT_ENABLED=true
```

### Partial Rollout:
```bash
# .env.local
NEXT_PUBLIC_FEATURE_PRICES_ENABLED=true      # Prices live
NEXT_PUBLIC_FEATURE_APPOINTMENT_ENABLED=false # Appointments still coming soon
```

## 🛠️ Technical Details

### Files Modified:
- `src/config/features.ts` - Feature configuration
- `src/hooks/useFeatures.ts` - Feature hook
- `src/app/[lang]/admin/features/page.tsx` - Admin panel page
- `src/components/NavItem.tsx` - Updated to use features
- `src/components/BookAppointmentButton.tsx` - Updated to use features
- `src/components/ContactBar.tsx` - Updated to use features

### Backward Compatibility:
The system maintains backward compatibility through the `showCountdown` helper:
```typescript
const { showCountdown } = useFeatures();
// showCountdown = true when any feature is disabled
// showCountdown = false when all features are enabled
```

## 🎉 Benefits

✅ **No Code Changes**: Toggle features without deploying
✅ **Environment Control**: Different settings per environment
✅ **Admin Panel**: Easy toggle during development
✅ **Flexible Messages**: Customize modal content
✅ **Gradual Rollout**: Enable features one by one
✅ **Fallback URLs**: Graceful degradation when disabled

## 🚨 Important Notes

1. **Environment Variables**: Must start with `NEXT_PUBLIC_` to work in browser
2. **Restart Required**: Changes to `.env.local` require server restart
3. **Admin Panel**: Accessible at `/admin/features` route
4. **Local Storage**: Admin panel changes are saved to localStorage
5. **Fallback URLs**: Ensure these routes exist when enabling features
