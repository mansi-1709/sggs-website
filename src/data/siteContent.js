export const siteChrome = {
  announcements: [
    'Admissions open for the 2026-27 academic session across UG, PG, and doctoral programs.',
    'NAAC accredited institute with a strong placement network and research-led teaching culture.',
    'Campus visits, counselling support, and department-level guidance are available every week.',
    'Explore scholarships, fee support, and student services from one connected experience.'
  ],
  quickSearches: ['Admissions', 'Placements', 'Scholarships', 'Departments', 'Contact'],
  topLinks: [
    { name: 'About', path: '/about' },
    { name: 'Academics', path: '/academics' },
    { name: 'Admissions', path: '/admissions' },
    { name: 'Placements', path: '/placements' },
    { name: 'Contact', path: '/contact' }
  ],
  navigationMenu: [
    {
      key: 'about',
      name: 'About',
      path: '/about',
      description: 'Institution profile, leadership message, milestones, and recognitions.',
      accent: 'Institution',
      dropdown: [
        { name: 'Institute Overview', path: '/about#overview', description: 'History, vision, and what defines SGGS.' },
        { name: 'Director Message', path: '/about#director', description: 'Leadership perspective and institutional priorities.' },
        { name: 'Accreditations', path: '/about#recognitions', description: 'NAAC, NBA, and quality benchmarks.' },
        { name: 'Achievements', path: '/about#achievements', description: 'Placement, research, and industry outcomes.' }
      ]
    },
    {
      key: 'academics',
      name: 'Academics',
      path: '/academics',
      description: 'Programs, curriculum, and the academic framework across disciplines.',
      accent: 'Learning',
      dropdown: [
        { name: 'UG Programs', path: '/academics#ug', description: 'B.Tech offerings and intake overview.' },
        { name: 'PG Programs', path: '/academics#pg', description: 'M.Tech and advanced specialization tracks.' },
        { name: 'Doctoral Studies', path: '/academics#phd', description: 'Research areas and doctoral pathways.' },
        { name: 'NEP 2020 Model', path: '/academics#nep', description: 'Flexible curriculum and multidisciplinary options.' }
      ]
    },
    {
      key: 'admissions',
      name: 'Admissions',
      path: '/admissions',
      description: 'Entry routes, fees, dates, documents, scholarships, and FAQs.',
      accent: 'Apply',
      dropdown: [
        { name: 'Application Steps', path: '/admissions#process', description: 'How to apply for UG, PG, and Ph.D. programs.' },
        { name: 'Important Dates', path: '/admissions#dates', description: 'Admission milestones for the current cycle.' },
        { name: 'Fee Structure', path: '/admissions#fees', description: 'Annual fees and one-time charges.' },
        { name: 'Scholarships', path: '/admissions#scholarships', description: 'Support schemes and financial assistance.' }
      ]
    },
    {
      key: 'campus',
      name: 'Campus Life',
      path: '/',
      description: 'Facilities, events, student experience, and life on campus.',
      accent: 'Campus',
      dropdown: [
        { name: 'Announcements', path: '/#announcements', description: 'Current notices and student updates.' },
        { name: 'Facilities', path: '/#facilities', description: 'Labs, library, hostels, and campus infrastructure.' },
        { name: 'News & Events', path: '/#news-events', description: 'Highlights from academic and campus life.' },
        { name: 'Gallery', path: '/#gallery', description: 'Snapshots from the SGGS environment.' }
      ]
    },
    {
      key: 'placements',
      name: 'Placements',
      path: '/placements',
      description: 'Placement outcomes, recruiter connect, and readiness programs.',
      accent: 'Career',
      dropdown: [
        { name: 'Placement Highlights', path: '/placements#highlights', description: 'Key statistics from the latest cycle.' },
        { name: 'Year-wise Data', path: '/placements#yearwise', description: 'Trend view across recent placement seasons.' },
        { name: 'Training Programs', path: '/placements#training', description: 'Aptitude, technical, and interview preparation.' },
        { name: 'Top Recruiters', path: '/placements#recruiters', description: 'Companies hiring SGGS graduates.' }
      ]
    },
    {
      key: 'contact',
      name: 'Contact',
      path: '/contact',
      description: 'Reach the institute, departments, and support channels quickly.',
      accent: 'Support',
      dropdown: [
        { name: 'Reach the Campus', path: '/contact#reach-us', description: 'Address, phone, email, and office hours.' },
        { name: 'Department Contacts', path: '/contact#departments', description: 'Admissions, examination, and placement desks.' },
        { name: 'Send an Enquiry', path: '/contact#enquiry', description: 'Use the contact form for assistance.' },
        { name: 'Quick Links', path: '/contact#quick-links', description: 'Common support and service shortcuts.' }
      ]
    }
  ],
  footerLinks: {
    explore: [
      { name: 'About SGGS', path: '/about' },
      { name: 'Academic Programs', path: '/academics' },
      { name: 'Admissions', path: '/admissions' },
      { name: 'Placements', path: '/placements' }
    ],
    studentServices: [
      { name: 'Campus Announcements', path: '/#announcements' },
      { name: 'Facilities', path: '/#facilities' },
      { name: 'News & Events', path: '/#news-events' },
      { name: 'Gallery', path: '/#gallery' }
    ],
    connect: [
      { name: 'Reach Us', path: '/contact#reach-us' },
      { name: 'Department Directory', path: '/contact#departments' },
      { name: 'Enquiry Form', path: '/contact#enquiry' },
      { name: 'Quick Links', path: '/contact#quick-links' }
    ]
  }
}

export const fetchSiteChrome = async () => siteChrome