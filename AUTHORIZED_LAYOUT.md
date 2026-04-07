# Authorized Layout - Farmer Dashboard

## Overview
The **Authorized Layout** is the main dashboard shown after farmers successfully complete login or signup. It's built with a farmer-friendly design using appropriate colors and features relevant to agricultural activities.

## 📁 Structure

### Main Entry Point
- **Location**: `/app/(tabs)/_layout.tsx` - Tab-based navigation
- **Redirect After Login**: Login and signup screens navigate to `/(tabs)` after success
- **Features**: Home, Scan, Market, Explore, Profile tabs

## 🎨 Design System

### Color Palette (Farmer & Crop Focused)
Based on `/constants/colors.ts`:

| Color | Hex Code | Usage |
|-------|----------|-------|
| Primary Green | `#2E7D32` | Main UI, CTAs, headers (trust & nature) |
| Secondary Green | `#66BB6A` | Crop-related elements (growth & health) |
| Accent Gold | `#FBC02D` | Harvest alerts & important actions |
| Sky Blue | `#4FC3F7` | Weather & climate data |
| Earth Brown | `#8D6E63` | Soil & land-related information |
| Dark | `#263238` | Text & shadows |

### Why These Colors?
- **Green**: Represents crops, growth, and nature (primary for trust)
- **Gold**: Symbolizes harvest and prosperity
- **Blue**: Represents weather and water (irrigation)
- **Brown**: Represents soil and earth
- **Light Background**: `#f8fdf8` (almost white with slight green tint for calmness)

## 📱 Main Screens

### 1. **Home Screen** (`/app/(tabs)/home.tsx`)
**Purpose**: Quick overview of farm status and daily alerts

**Components**:
- **Header Section**
  - Greeting with farmer name
  - Logout button
  
- **Weather Card**
  - Current temperature
  - Weather condition
  - Humidity percentage
  - Wind speed
  - Sky blue border accent

- **Your Crops Section**
  - Crop name with emoji
  - Current health status (Healthy/Needs Water/Pest Alert)
  - Days to harvest badge
  - Color-coded status updates

- **Quick Actions Grid** (2x2)
  - Scan Crop (Camera icon)
  - Irrigation (Water icon)
  - Pest Alert (Bug icon)
  - Analytics (Chart icon)

- **Important Alerts Section**
  - Color-coded alerts based on urgency
  - Action-oriented descriptions
  - Pest and irrigation recommendations

- **Farm Statistics Footer**
  - Total acres
  - Number of crops
  - Overall farm health percentage

### 2. **Profile Screen** (`/app/(tabs)/profile.tsx`)
**Purpose**: Farmer profile management and settings

**Components**:
- **Profile Header**
  - Profile image placeholder
  - Farmer name
  - Location & contact
  - Edit profile button

- **Farm Details Card**
  - Total land size
  - Main crops cultivated
  - Farming experience

- **Settings Card**
  - Push notifications toggle
  - Language selection
  - Help & Support link
  - Terms & Privacy link

- **Statistics Card**
  - Soil health percentage
  - Harvest yield
  - Best practices adopted

- **Logout Button**
  - Red background for safety/importance

## 🔄 Navigation Flow

```
Login/Signup Screen
        ↓
    /(tabs) [Authorized Layout]
        ├── /home (Default)
        ├── /scan
        ├── /market
        ├── /explore
        └── /profile
```

## 🎯 Tab Bar Customization

Each tab has:
- **Label**: Text displayed below icon
- **Icon**: Ionicons for consistency
- **Active Color**: Primary Green (#2E7D32)
- **Inactive Color**: Gray (#999)
- **Styling**: Bold labels, proper spacing

## 📊 Key Features for Farmers

1. **Real-time Weather Data**
   - Impacts irrigation decisions
   - Risk assessment for crops

2. **Crop Health Monitoring**
   - Visual status indicators
   - Days to harvest countdown
   - Alert system for issues

3. **Quick Actions**
   - One-tap access to important features
   - Contextual information

4. **Alert System**
   - Color-coded urgency levels
   - Actionable recommendations
   - Push notifications support

5. **Profile Management**
   - Easy access to farm info
   - Settings customization
   - Experience tracking

## 🌾 Farmer-Friendly Features

✅ **Simple Navigation**: Bottom tabs easy to tap
✅ **Visual Indicators**: Emojis and colors for quick understanding
✅ **Accessibility**: Large touch targets, readable fonts
✅ **Relevant Information**: Only data farmers care about
✅ **Action-Oriented**: Clear next steps for alerts
✅ **Local Context**: Village names, local units (acres)
✅ **Culturally Appropriate**: Respectful greeting ("🙏 Welcome Back")

## 🔐 Security & Data

- Logout functionality available on home and profile
- Session validation on tab navigation
- User data stored locally (can be integrated with backend)

## 📝 Extending the Screens

To add more features:

1. **Add a new tab**: Update `_layout.tsx` with new screen
2. **Add alerts**: Expand `crops` array in home.tsx
3. **Add actions**: Add more items to `quickActions` array
4. **Customize colors**: Update `Colors` in `/constants/colors.ts`
5. **Add widgets**: Create reusable components in `/components`

## 🚀 Next Steps

After login/signup, farmers see:
1. **Home**: Quick farm status and weather
2. **Scan**: Crop disease detection with camera
3. **Market**: Crop prices and market trends
4. **Explore**: Educational content and best practices
5. **Profile**: Account and farm management

---

**Design Philosophy**: Keep it simple, visual, and actionable. Every screen should help farmers make better decisions quickly.
