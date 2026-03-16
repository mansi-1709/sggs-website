# 📸 SGGS Website - Images Required

This document lists all the images needed for the SGGS Institute website. The paths match the code implementation.

## 🔵 Color Scheme (60-30-10 Rule)
Based on the SGGS logo:
- **60% - Light backgrounds**: White (#ffffff), Light Blue-Gray (#f8fafc to #f1f5f9)
- **30% - Primary Navy Blue**: #1e3a8a (Main brand color from logo)
- **10% - Secondary Orange**: #f97316 (Accent highlights)

---

## 📁 Directory Structure

```
public/
├── images/
│   ├── hero/
│   │   ├── hero1.jpeg (already exists)
│   │   ├── hero2.png (already exists)
│   │   ├── hero31.jpeg (already exists)
│   │   ├── hero-4.jpg (add similar campus/events image)
│   │   └── hero-5.jpg (add similar campus/students image)
│   ├── about/
│   │   ├── campus-overview.jpg
│   │   ├── main-building.jpg
│   │   ├── campus-green.jpg
│   │   └── director-photo.jpg
│   ├── facilities/
│   │   ├── computing-center.jpg
│   │   ├── innovation-lab.jpg
│   │   ├── library-exterior.jpg
│   │   ├── library-interior.jpg
│   │   ├── robotic-center.jpg
│   │   ├── industry-lab.jpg
│   │   ├── research-center.jpg
│   │   ├── sports-complex.jpg
│   │   ├── hostel-exterior.jpg
│   │   ├── hostel-room.jpg
│   │   ├── auditorium.jpg
│   │   └── cafeteria.jpg
│   ├── departments/
│   │   ├── dept-computer-science.jpg
│   │   ├── dept-mechanical.jpg
│   │   ├── dept-civil.jpg
│   │   ├── dept-electrical.jpg
│   │   ├── dept-electronics.jpg
│   │   ├── dept-information-tech.jpg
│   │   ├── dept-mba.jpg
│   │   └── dept-mtech.jpg
│   ├── events/
│   │   ├── placement-ceremony.jpg
│   │   ├── conference-2026.jpg
│   │   ├── alumni-meet.jpg
│   │   ├── campus-to-corporate.jpg
│   │   ├── cultural-fest.jpg
│   │   ├── sports-day.jpg
│   │   ├── tech-fest.jpg
│   │   ├── workshop.jpg
│   │   ├── hackathon.jpg
│   │   ├── convocation.jpg
│   │   ├── industrial-visit.jpg
│   │   └── research-symposium.jpg
│   ├── alumni/
│   │   ├── alumni-navin-chandra.jpg
│   │   ├── alumni-tarendra.jpg
│   │   ├── alumni-abhay.jpg
│   │   ├── alumni-priyanka.jpg
│   │   ├── alumni-disha.jpg
│   │   ├── alumni-khushal.jpg
│   │   └── alumni-rupali.jpg
│   ├── gallery/
│   │   ├── campus/
│   │   │   ├── campus-1.jpg to campus-6.jpg
│   │   ├── infrastructure/
│   │   │   ├── infra-1.jpg to infra-6.jpg
│   │   ├── events/
│   │   │   ├── event-1.jpg to event-6.jpg
│   │   └── students/
│   │       ├── student-1.jpg to student-6.jpg
│   ├── banners/
│   │   ├── banner-about.jpg
│   │   ├── banner-academics.jpg
│   │   ├── banner-admissions.jpg
│   │   ├── banner-placements.jpg
│   │   ├── banner-contact.jpg
│   │   └── banner-gallery.jpg
│   ├── logos/
│   │   ├── sggs-logo.png (main logo)
│   │   ├── logo-naac.png
│   │   ├── logo-nba.png
│   │   ├── logo-aicte.png
│   │   ├── logo-nirf.png
│   │   ├── logo-iso.png
│   │   ├── logo-maharashtra-govt.png
│   │   ├── logo-ugc.png
│   │   └── logo-teqip.png
│   └── companies/ (placement recruiters)
│       ├── tcs.png
│       ├── infosys.png
│       ├── wipro.png
│       └── ... (30+ more company logos)
```

---

## 🎯 Priority Images (Required Immediately)

### 1. Hero Carousel (5 images) - **HIGH PRIORITY**
- **Path**: `/images/hero/`
- **Dimensions**: 1920x1080px (16:9 ratio)
- **Format**: JPG or WebP

✅ Already have:
- `hero1.jpeg` - Use for Slide 1 or 4
- `hero2.png` - Use for Slide 2 or 5  
- `hero31.jpeg` - Use for Slide 3

🔴 Need to add:
- `hero-4.jpg` - Research/Innovation themed (lab, students doing projects)
- `hero-5.jpg` - Campus life themed (students, green campus, activities)

**Note**: You can reuse existing images for now or use placeholder images.

---

### 2. About Section Images - **MEDIUM PRIORITY**
- **Path**: `/images/about/`
- **Dimensions**: 800x600px (4:3 ratio)

Required:
- `campus-overview.jpg` - Aerial or wide view of 46-acre campus
- `director-photo.jpg` - Professional headshot (400x500px portrait)

Optional (can use placeholders):
- `main-building.jpg`
- `campus-green.jpg`

---

### 3. Department Images - **LOW PRIORITY**
- **Path**: `/images/departments/`
- **Dimensions**: 800x600px

Use stock images or actual department photos:
- Computer lab for CS
- Workshop for Mechanical
- Lab equipment for Electronics, etc.

---

### 4. Logos & Accreditations - **MEDIUM PRIORITY**
- **Path**: `/images/logos/`
- **Format**: PNG with transparent background
- **Dimensions**: 200x200px

Download official logos from:
- NAAC: https://www.naac.gov.in
- NBA: https://www.nbaind.org
- AICTE: https://www.aicte-india.org
- NIRF: https://www.nirfindia.org

---

## 🎨 Quick Start - Minimal Setup

To get the website running immediately, you only need:

1. **Keep existing hero images**: 
   - hero1.jpeg
   - hero2.png
   - hero31.jpeg

2. **Add placeholders for missing images**:
   Use services like:
   - https://placehold.co/1920x1080 (for hero slides)
   - https://placehold.co/800x600 (for about/department images)
   - https://ui-avatars.com/api/ (for director/alumni photos)

3. **Use gradient placeholders** (already in code):
   The design system includes beautiful gradient backgrounds that work great as placeholders.

---

## 📝 Image Guidelines

### For Hero Carousel:
- **Must**: High-quality, well-lit images
- **Should**: Showcase campus, students, labs, events
- **Avoid**: Dark, blurry, or low-resolution images

### For About/Directory Photos:
- **Must**: Professional headshots
- **Background**: Preferably solid or blurred
- **Size**: At least 400x500px for portraits

### For Events/Gallery:
- **Must**: Good lighting, clear subjects
- **Include**: People in action (students, faculty, events)
- **Format**: JPG or WebP for faster loading

---

## 🔄 Image Optimization

Before adding images:

1. **Compress images**: Use tools like:
   - TinyPNG (https://tinypng.com)
   - Squoosh (https://squoosh.app)

2. **Convert to WebP** for better performance:
   ```bash
   # Using online tools or CLI
   cwebp input.jpg -q 80 -o output.webp
   ```

3. **Ensure proper dimensions**:
   - Resize images to exact dimensions needed
   - Use consistent aspect ratios

---

## 🎭 Using Placeholder Services

### Temporary Solution:

In your code, you can use placeholder services:

```jsx
// Example for hero image
<img 
  src="https://placehold.co/1920x1080/1e3a8a/ffffff?text=SGGS+Campus" 
  alt="Campus" 
/>

// Example for director photo
<img 
  src="https://ui-avatars.com/api/?name=Director+Name&size=400&background=1e3a8a&color=fff"
  alt="Director"
/>
```

---

## ✅ Current Status

**Existing Images** (in `/public/images/hero/`):
- ✅ hero1.jpeg
- ✅ hero2.png
- ✅ hero31.jpeg

**Images Needed**:
- 🔴 2 more hero carousel images
- 🔴 About section images
- 🔴 Director/faculty photos
- 🟡 Department images (can use placeholders)
- 🟡 Event images (can add slowly)
- 🟡 Alumni photos (can add slowly)

---

## 🚀 Recommendation

**Phase 1 - Launch (Minimum Required)**:
1. Use existing 3 hero images
2. Add gradient/placeholder for missing hero slides
3. Use UI Avatars for director photo
4. Use gradient backgrounds for about section

**Phase 2 - Enhancement**:
1. Add actual campus photos
2. Replace placeholders with real images
3. Add department-specific images

**Phase 3 - Complete**:
1. Add all event images
2. Add gallery collection
3. Add alumni photos
4. Add company logos

---

## 📞 Need Images?

If you don't have images, you can:

1. **Use free stock photos**:
   - Unsplash: https://unsplash.com (search: "engineering campus", "students studying", etc.)
   - Pexels: https://pexels.com
   - Pixabay: https://pixabay.com

2. **Use AI-generated placeholders**:
   - DALL-E or Midjourney for custom campus images
   - Generated placeholders that match your color scheme

3. **Request from institute**:
   - Contact SGGS administration for official photos
   - Archive of past events and activities

---

## 🎯 Next Steps

1. ✅ Design system implemented (Navy Blue theme)
2. ✅ All pages created (Home, About, Academics, Admissions, Placements)
3. ✅ Routing configured
4. 🔄 Add actual images or use placeholders
5. 🔄 Test all pages
6. 🔄 Deploy

The website is **fully functional** with or without actual images. The design gracefully handles missing images with gradient backgrounds and placeholders!
