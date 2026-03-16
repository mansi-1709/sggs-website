import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaDownload, FaChevronRight } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const NewsUpdatesOption3 = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  // Mixed dataset optimized for list view
  const updates = [
    { id: 1, type: 'Notice', urgency: 'High', date: '11', month: 'Mar', year: '2026', title: 'Schedule for ISE II Examinations (Odd Semester 2025-26)', department: 'Examination Dept', link: '#' },
    { id: 2, type: 'Event', date: '05', month: 'Mar', year: '2026', title: 'Record Placement Season: Over 400+ students secure positions in top-tier companies.', department: 'Placement Cell', link: '#' },
    { id: 3, type: 'Research', date: '28', month: 'Feb', year: '2026', title: 'International Conference AESSEE-2026: Proceedings and Keynote Summaries', department: 'R&D', link: '#' },
    { id: 4, type: 'Notice', date: '15', month: 'Feb', year: '2026', title: 'Degree Distribution Ceremony Guidelines and Registration Portal', department: 'Academic Office', link: '#' },
    { id: 5, type: 'Partnership', date: '22', month: 'Jan', year: '2026', title: 'Memorandum of Understanding signed with EC-Council for Academic Cybersecurity Integration', department: 'Directorate', link: '#' },
  ]

  return (
    <section ref={ref} className="py-24 bg-white border-y border-gray-200 relative overflow-hidden">
      {/* Structural left border hint */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gray-900 h-full hidden lg:block"></div>

      <div className="container mx-auto px-4 max-w-5xl relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b-2 border-gray-900 pb-4">
          <div>
            <span className="text-secondary font-bold tracking-widest uppercase text-sm mb-2 block">Official Communications</span>
            <h2 className="text-4xl font-black text-gray-900 font-poppins uppercase tracking-tight">Institutional Updates</h2>
          </div>
          <Link to="/notices" className="group flex items-center gap-2 text-sm font-bold text-gray-900 hover:text-primary transition-colors mt-4 md:mt-0 uppercase tracking-wider">
            View Archives
            <span className="bg-gray-100 group-hover:bg-primary/10 p-2 rounded-full transition-colors">
              <FaChevronRight className="w-3 h-3" />
            </span>
          </Link>
        </div>

        <div className="flex flex-col">
          {updates.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="group flex flex-col md:flex-row gap-6 md:gap-8 py-6 md:py-8 border-b border-gray-200 hover:bg-gray-50/50 transition-colors"
            >
              
              {/* Date Block */}
              <div className="flex-shrink-0 flex md:flex-col items-center md:items-start gap-3 md:gap-0 w-32">
                <span className="text-4xl md:text-5xl font-black text-gray-900 tabular-nums leading-none tracking-tighter">
                  {item.date}
                </span>
                <div className="flex flex-col uppercase font-bold tracking-widest text-gray-500 mt-1">
                  <span className="text-sm">{item.month}</span>
                  <span className="text-xs text-gray-400">{item.year}</span>
                </div>
              </div>

              {/* Content Block */}
              <div className="flex-grow">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded text-xs font-bold uppercase tracking-wider border border-gray-200">
                    {item.type}
                  </span>
                  {item.urgency && (
                    <span className="bg-red-600 text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-wider">
                      {item.urgency} Action
                    </span>
                  )}
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 hidden sm:inline-block">
                    {item.department}
                  </span>
                </div>
                
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 group-hover:text-primary transition-colors leading-snug">
                  <Link to={item.link} className="hover:underline decoration-2 underline-offset-4">
                    {item.title}
                  </Link>
                </h3>
              </div>

              {/* Action Block */}
              <div className="flex-shrink-0 flex items-center md:justify-end mt-2 md:mt-0">
                {item.type === 'Notice' ? (
                  <button className="flex items-center gap-2 text-sm font-bold text-primary hover:text-gray-900 transition-colors bg-primary/5 hover:bg-gray-100 px-4 py-2 rounded-lg border border-primary/20">
                    <FaDownload /> PDF
                  </button>
                ) : (
                  <Link to={item.link} className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-300 text-gray-400 group-hover:border-primary group-hover:text-primary transition-all group-hover:translate-x-2">
                    <FaChevronRight />
                  </Link>
                )}
              </div>

            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  )
}

export default NewsUpdatesOption3
