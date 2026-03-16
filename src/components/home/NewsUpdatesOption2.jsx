import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaBullhorn, FaFileAlt, FaNewspaper, FaClock, FaCalendarAlt, FaDownload, FaArrowRight } from 'react-icons/fa'
import SectionHeader from '../shared/SectionHeader'

const NewsUpdatesOption2 = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [activeTab, setActiveTab] = useState('all')

  const tabs = [
    { id: 'all', label: 'All Updates' },
    { id: 'announcements', label: 'Announcements', icon: FaBullhorn },
    { id: 'exams', label: 'Exam Notices', icon: FaFileAlt },
    { id: 'news', label: 'News & Events', icon: FaNewspaper },
  ]

  const announcementsData = [
    { id: 'a1', type: 'announcements', title: 'EC-Council Academic Partnership', date: 'Jan 22, 2026', description: 'Exciting partnership with EC-Council for cybersecurity certification programs', tag: 'Partnership', color: 'bg-blue-500' },
    { id: 'a2', type: 'announcements', title: 'Alumni Meet Registration Open', date: 'Nov 19, 2025', description: 'Register now for the annual alumni reunion celebration', tag: 'Event', color: 'bg-purple-500' },
    { id: 'a3', type: 'announcements', title: 'International Conference AESSEE-2026', date: 'Nov 13, 2025', description: 'Call for papers - International Conference on Advanced Engineering', tag: 'Conference', color: 'bg-green-500' },
  ]

  const examsData = [
    { id: 'e1', type: 'exams', title: 'ISE II Time Table (Odd Semester)', date: 'Mar 11, 2026', description: 'View the complete schedule for the upcoming ISE II examinations.', tag: 'Time Table', status: 'New', color: 'bg-red-500' },
    { id: 'e2', type: 'exams', title: 'Degree Distribution Ceremony', date: 'Feb 15, 2026', description: 'Details regarding the distribution of original degree certificates.', tag: 'Event', status: 'Important', color: 'bg-primary' },
    { id: 'e3', type: 'exams', title: 'ISE I Time Table (Odd Semester)', date: 'Jan 25, 2026', description: 'Schedule for the first in-semester examinations.', tag: 'Time Table', color: 'bg-gray-500' },
  ]

  const newsData = [
    { id: 'n1', type: 'news', title: 'Record Placement Season', date: 'Mar 5, 2026', description: 'Over 400+ students placed in top companies with highest package of ₹45 LPA.', tag: 'Placement', image: 'from-blue-500 to-cyan-400' },
    { id: 'n2', type: 'news', title: 'International Research Conference', date: 'Feb 28, 2026', description: 'SGGS hosts successful IEEE conference with 200+ research papers.', tag: 'Research', image: 'from-purple-500 to-pink-500' },
  ]

  const allData = [...announcementsData, ...examsData, ...newsData].sort((a, b) => new Date(b.date) - new Date(a.date))
  const displayData = activeTab === 'all' ? allData : allData.filter(item => item.type === activeTab)

  return (
    <section ref={ref} className="py-24 bg-gray-50/50">
      <div className="container mx-auto px-4 max-w-7xl">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={inView ? { opacity: 1, y: 0 } : {}}
           transition={{ duration: 0.6 }}
           className="mb-12 text-center"
        >
          <SectionHeader
            eyebrow="Campus Life"
            title="Campus Updates"
            description="Stay informed with the latest announcements, exam schedules, and campus news all in one place."
            align="center"
          />
        </motion.div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === tab.id 
                  ? 'bg-gray-900 text-white shadow-md' 
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {tab.icon && <tab.icon className={activeTab === tab.id ? 'text-white' : 'text-gray-400'} />}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {displayData.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-shadow group flex flex-col h-full"
              >
                
                {/* Header/Tags */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    {item.type === 'news' && item.image ? (
                        <span className={`bg-gradient-to-r ${item.image} text-white text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider`}>
                          {item.tag}
                        </span>
                    ) : (
                        <span className={`${item.color || 'bg-gray-800'} text-white text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider`}>
                          {item.tag}
                        </span>
                    )}

                    {item.status && (
                      <span className="bg-red-50 text-red-600 border border-red-200 text-xs px-2 py-1 rounded font-bold uppercase tracking-wider animate-pulse relative flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span>
                        {item.status}
                      </span>
                    )}
                  </div>
                  
                  {item.type === 'exams' && (
                     <button className="text-gray-400 hover:text-primary transition-colors p-1" title="Download Notice">
                       <FaDownload />
                     </button>
                  )}
                </div>

                {/* Date */}
                <div className="flex items-center text-sm text-gray-500 mb-3 font-medium">
                  {item.type === 'exams' ? <FaCalendarAlt className="mr-2" /> : <FaClock className="mr-2" />}
                  {item.date}
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors line-clamp-2">
                  {item.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed text-sm mb-6 flex-grow">
                  {item.description}
                </p>

                {/* Footer Action */}
                <div className="mt-auto pt-4 border-t border-gray-100">
                   <button className="flex items-center gap-2 text-sm font-bold text-gray-900 group-hover:text-primary transition-colors">
                     Read Full Details <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                   </button>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {displayData.length === 0 && (
          <div className="text-center py-20 text-gray-500">
             No updates available for this category right now.
          </div>
        )}

      </div>
    </section>
  )
}

export default NewsUpdatesOption2
