# 🎯 WHERE TO ADD YOUR LOGO

## 📍 Logo Location

Place your SGGS logo file at this exact path:

```
public/images/logos/sggs-logo.png
```

## 📋 Logo Requirements

### ✅ Must Have:
1. **Format**: PNG with **TRANSPARENT background**
2. **Size**: Minimum 200x200px (Recommended: 512x512px or higher)
3. **File Name**: Exactly `sggs-logo.png` (lowercase)
4. **Background**: TRANSPARENT (no navy blue background)

### 🔧 How to Remove Background:

1. **Option 1 - Use Remove.bg** (Easiest):
   - Go to: https://www.remove.bg
   - Upload your logo image
   - Download the PNG with transparent background
   - Rename to `sggs-logo.png`

2. **Option 2 - Use Canva**:
   - Upload image to Canva
   - Use Background Remover tool
   - Download as PNG

3. **Option 3 - Use Photoshop/GIMP**:
   - Open image
   - Select and delete background
   - Save as PNG-24 with transparency

## 📂 Directory Structure

```
public/
└── images/
    └── logos/
        └── sggs-logo.png  ← ADD YOUR LOGO HERE
        └── README.md (instructions file)
```

## 🔍 Current Status

The navbar code already has the logo placeholder set up at line 156-177 in:
- **File**: `src/components/Navbar.jsx`
- **Code Location**: Inside the logo section

```jsx
<img 
  src="/images/logos/sggs-logo.png"  ← This is looking for your logo
  alt="SGGS Logo" 
  className="h-20 w-20 object-contain"
/>
```

## ✨ What Happens Next?

### Before Adding Logo:
- Shows a **blue gradient icon with graduation cap** (fallback)

### After Adding Logo:
- Shows your **actual SGGS logo** with transparent background
- Logo will be 80x80px (h-20 w-20 in Tailwind)
- Automatically scales and centers the logo

## 🚀 Quick Steps

1. Remove background from your logo → https://remove.bg
2. Save as: `sggs-logo.png`
3. Place in: `public/images/logos/`
4. Refresh browser → Logo appears automatically!

## 📝 Notes

- The logo displays next to the college name in the header
- It's positioned in the top section of the navbar
- No code changes needed after placing the file
- The fallback icon will automatically hide when logo loads
- Logo uses "object-contain" so it won't distort

---

**Need help?** Just place the logo file in the path above and it will work automatically!
