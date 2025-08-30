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
- **Default State**: Enabled (can be disabled)
- **Modal**: None (when disabled, shows as non-clickable)
- **Fallback URL**: `/impressum`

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

### Option 2: Hidden Admin Panel

1. **Access**: Press `Ctrl+Shift+F` (works on all platforms including Mac)
2. **Location**: Hidden gear icon in top-right corner (20% opacity)
3. **Features**: Toggle features on/off in real-time
4. **Save**: Click "Save & Reload" to apply changes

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
- Shows modal with custom message
- No navigation to fallback URL
- User sees "coming soon" information

### When Feature is **Disabled without Modal**:
- Shows as non-clickable, dimmed text
- No navigation to fallback URL
- User sees the feature but cannot interact with it

### When Feature is **Enabled**:
- Works normally
- Navigates to fallback URL
- No modal shown

## 📱 Usage Examples

### Current Behavior (Default):
```typescript
// Prices: Disabled → Shows modal
// Appointment: Disabled → Shows modal  
// Contact: Enabled → Works normally (can be disabled)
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
- `src/components/FeatureTogglePanel.tsx` - Admin panel
- `src/components/NavItem.tsx` - Updated to use features
- `src/components/BookAppointmentButton.tsx` - Updated to use features
- `src/components/Header.tsx` - Added admin panel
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
3. **Admin Panel**: Only visible when `Ctrl+Shift+F` is pressed
4. **Local Storage**: Admin panel changes are saved to localStorage
5. **Fallback URLs**: Ensure these routes exist when enabling features
