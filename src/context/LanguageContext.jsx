import { createContext, useContext, useState } from 'react'

const LanguageContext = createContext()

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

export const translations = {
  en: {
    // Navigation
    home: 'Home',
    administration: 'Administration',
    academics: 'Academics',
    accreditation: 'Accreditation',
    studentCorner: 'Student Corner',
    admissions: 'Admissions',
    placements: 'Placements',
    alumni: 'Alumni',
    tender: 'Tender',
    nirf: 'NIRF',
    newsEvents: 'News & Events',
    pragya2026: 'PRAGYA 2026',
    contact: 'Contact',
    
    // Academics Dropdown
    academicCalendar: 'Academic Calendar',
    academicProgrammes: 'Academic Programmes',
    rulesRegulations: 'Rules and Regulations',
    mandatoryDisclosure: 'Mandatory Disclosure',
    departments: 'Departments',
    curriculum: 'Curriculum',
    examinationSystem: 'Examination System',
    transcriptRequest: 'Transcript Request',
    academicVerification: 'Academic Verification',
    
    // Student Corner Dropdown
    studentPortalLogin: 'Student Portal Login',
    resultsTranscripts: 'Results & Transcripts',
    timetables: 'Timetables',
    attendanceRecords: 'Attendance Records',
    studentActivities: 'Student Activities',
    clubsSocieties: 'Clubs and Societies',
    studentResources: 'Student Resources',
    hostelInformation: 'Hostel Information',
    transportFacility: 'Transport Facility',
    learningResources: 'Learning Resources',
    
    // Search
    search: 'Search',
    searchPlaceholder: 'Search...',
  },
  mr: {
    // Navigation
    home: 'मुख्यपृष्ठ',
    administration: 'प्रशासन',
    academics: 'शैक्षणिक',
    accreditation: 'मान्यता',
    studentCorner: 'विद्यार्थी कॉर्नर',
    admissions: 'प्रवेश',
    placements: 'नियुक्ती',
    alumni: 'माजी विद्यार्थी',
    tender: 'निविदा',
    nirf: 'एनआयआरएफ',
    newsEvents: 'बातम्या आणि कार्यक्रम',
    pragya2026: 'प्राज्ञा २०२६',
    contact: 'संपर्क',
    
    // Academics Dropdown
    academicCalendar: 'शैक्षणिक दिनदर्शिका',
    academicProgrammes: 'शैक्षणिक कार्यक्रम',
    rulesRegulations: 'नियम आणि नियमन',
    mandatoryDisclosure: 'अनिवार्य प्रकटीकरण',
    departments: 'विभाग',
    curriculum: 'अभ्यासक्रम',
    examinationSystem: 'परीक्षा प्रणाली',
    transcriptRequest: 'प्रतिलेख विनंती',
    academicVerification: 'शैक्षणिक सत्यापन',
    
    // Student Corner Dropdown
    studentPortalLogin: 'विद्यार्थी पोर्टल लॉगिन',
    resultsTranscripts: 'निकाल आणि प्रतिलेख',
    timetables: 'वेळापत्रक',
    attendanceRecords: 'उपस्थिती नोंदी',
    studentActivities: 'विद्यार्थी क्रियाकलाप',
    clubsSocieties: 'संघ आणि संस्था',
    studentResources: 'विद्यार्थी संसाधने',
    hostelInformation: 'वसतीगृह माहिती',
    transportFacility: 'वाहतूक सुविधा',
    learningResources: 'शिक्षण संसाधने',
    
    // Search
    search: 'शोधा',
    searchPlaceholder: 'शोधा...',
  },
}

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en')

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'mr' : 'en'))
  }

  const t = (key) => {
    return translations[language][key] || key
  }

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}
