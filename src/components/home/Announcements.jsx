import { motion } from 'framer-motion'
import { FaBullhorn, FaClock } from 'react-icons/fa'

const Announcements = () => {
  const announcements = [
    {
      title: 'EC-Council Academic Partnership',
      date: 'January 22, 2026',
      description: 'Exciting partnership with EC-Council for cybersecurity certification programs',
      tag: 'Partnership',
      color: 'bg-blue-500',
    },
    {
      title: 'Alumni Meet Registration Open',
      date: 'November 19, 2025',
      description: 'Register now for the annual alumni reunion celebration',
      tag: 'Event',
      color: 'bg-purple-500',
    },
    {
      title: 'International Conference AESSEE-2026',
      date: 'November 13, 2025',
      description: 'Call for papers - International Conference on Advanced Engineering & Science',
      tag: 'Conference',
      color: 'bg-green-500',
    },
    {
      title: 'Ph.D. Admissions Open',
      date: 'August 1, 2025',
      description: 'Applications invited for Ph.D. programs in various engineering disciplines',
      tag: 'Admission',
      color: 'bg-orange-500',
    },
  ]

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="bg-primary p-3 rounded-lg">
            <FaBullhorn className="text-white text-2xl" />
          </div>
          <h3 className="text-2xl font-bold text-primary">Announcements</h3>
        </div>
        <button className="text-secondary hover:text-orange-600 font-semibold text-sm transition-colors">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {announcements.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="relative pl-6 pb-6 border-l-2 border-gray-200 last:border-l-0 last:pb-0 group hover:border-secondary transition-colors"
          >
            {/* Timeline dot */}
            <div className={`absolute left-0 top-0 -ml-2 w-4 h-4 ${item.color} rounded-full border-4 border-white shadow-md group-hover:scale-125 transition-transform`}></div>
            
            <div className="cursor-pointer">
              <div className="flex items-start justify-between mb-2">
                <span className={`${item.color} text-white text-xs px-3 py-1 rounded-full font-semibold`}>
                  {item.tag}
                </span>
                <div className="flex items-center text-gray-500 text-xs">
                  <FaClock className="mr-1" />
                  {item.date}
                </div>
              </div>
              <h4 className="font-bold text-gray-800 mb-1 group-hover:text-secondary transition-colors">
                {item.title}
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Announcements
