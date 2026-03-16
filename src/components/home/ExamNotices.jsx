import { motion } from 'framer-motion'
import { FaFileAlt, FaCalendarAlt, FaDownload } from 'react-icons/fa'

const ExamNotices = () => {
  const notices = [
    {
      title: 'ISE II Time Table (Odd Semester 2025-26)',
      date: 'March 11, 2026',
      type: 'Time Table',
      status: 'New',
    },
    {
      title: 'Degree Distribution Ceremony',
      date: 'February 15, 2026',
      type: 'Event',
      status: 'Important',
    },
    {
      title: 'ISE I Time Table (Odd Semester 2025-26)',
      date: 'January 25, 2026',
      type: 'Time Table',
      status: '',
    },
  ]

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="bg-secondary p-3 rounded-lg">
            <FaFileAlt className="text-white text-2xl" />
          </div>
          <h3 className="text-2xl font-bold text-primary">Exam Notices</h3>
        </div>
        <button className="text-secondary hover:text-orange-600 font-semibold text-sm transition-colors">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {notices.map((notice, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="bg-gradient-to-r from-gray-50 to-white p-4 rounded-xl border border-gray-200 hover:border-secondary hover:shadow-lg transition-all duration-300 group cursor-pointer"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-primary/10 text-primary text-xs px-3 py-1 rounded-full font-semibold">
                    {notice.type}
                  </span>
                  {notice.status && (
                    <span className="bg-red-500 text-white text-xs px-3 py-1 rounded-full font-semibold animate-pulse">
                      {notice.status}
                    </span>
                  )}
                </div>
                <h4 className="font-bold text-gray-800 mb-2 group-hover:text-secondary transition-colors">
                  {notice.title}
                </h4>
                <div className="flex items-center text-gray-500 text-sm">
                  <FaCalendarAlt className="mr-2" />
                  {notice.date}
                </div>
              </div>
              <button className="bg-secondary/10 text-secondary p-3 rounded-lg hover:bg-secondary hover:text-white transition-all duration-300 ml-4">
                <FaDownload />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-xl border-l-4 border-primary">
        <p className="text-sm text-gray-700">
          <strong className="text-primary">Note:</strong> For detailed exam schedules and updates, please visit the Examination section or contact the Examination Department.
        </p>
      </div>
    </div>
  )
}

export default ExamNotices
