# Navigation & Theme Documentation

## 🎨 Color Theme (60-30-10 Rule)

The website uses a professional color scheme following the 60-30-10 design rule:

### Color Palette

- **60% Background (Neutral)**: Warm Beige `#f5f5f0`
  - Used for backgrounds and light surfaces
  - Creates a warm, welcoming feel
  
- **30% Primary (Emerald Green)**: `#047857`
  - Main brand color
  - Used for headers, buttons, and key UI elements
  - Variations: `primary-50` to `primary-900`
  
- **10% Accent (Amber Gold)**: `#f59e0b`
  - Highlight and call-to-action color
  - Used for hover states, badges, and important elements
  - Variations: `accent-50` to `accent-900`

## 🧭 Navigation Structure

### Main Navigation Items

1. **Home** - No dropdown
2. **Administration** - No dropdown
3. **Academics** ⬇️ - WITH DROPDOWN
   - Academic Calendar
   - Academic Programmes
   - Rules and Regulations
   - Mandatory Disclosure
   - Departments
   - Curriculum
   - Examination System
   - Transcript Request
   - Academic Verification

4. **Accreditation** - No dropdown
5. **Student Corner** ⬇️ - WITH DROPDOWN
   - Student Portal Login
   - Results & Transcripts
   - Timetables
   - Attendance Records
   - Student Activities
   - Clubs and Societies
   - Student Resources
   - Hostel Information
   - Transport Facility
   - Learning Resources

6. **Admissions** - No dropdown
7. **Placements** - No dropdown
8. **Alumni** - No dropdown
9. **Tender** - No dropdown
10. **NIRF** - No dropdown
11. **News & Events** - No dropdown
12. **PRAGYA 2026** - Annual Festival - No dropdown
13. **Contact** - No dropdown

## 🔧 Features

### Search Functionality
- Desktop: Click search icon to expand search bar
- Mobile: Always visible in mobile menu
- Real-time search capability

### Language Toggle
- Supports English and Marathi (मराठी)
- Toggle between languages using the globe icon
- All navigation items translate automatically
- Persistent across page navigation

### Responsive Design
- Desktop: Full horizontal navigation with dropdowns
- Tablet/Mobile: Hamburger menu with expandable sections
- Touch-friendly for mobile devices

## 🌐 Language Support

The website supports bilingual content:

### English (en)
- Default language
- Full navigation in English

### Marathi (mr - मराठी)
- Regional language support
- Complete translation of all navigation items

## 💻 Technical Implementation

### Components Used
- `Navbar.jsx` - Main navigation component
- `LanguageContext.jsx` - Language state management
- `tailwind.config.js` - Color theme configuration

### Key Technologies
- React Router for navigation
- Framer Motion for animations
- React Icons for icon library
- Context API for language management

## 🎯 Usage

### Toggle Language
Click the language button showing "English" or "मराठी" to switch languages.

### Access Dropdowns
Hover over "Academics" or "Student Corner" to see dropdown menus.

### Search
Click the search icon, type your query, and press Enter or click the search button.

### Mobile Navigation
Tap the hamburger menu icon to open the mobile navigation panel.

## 🚀 Future Enhancements
- Search results page
- Mega menu for departments
- Quick links for frequent actions
- Breadcrumb navigation
- User authentication integration
