import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaLaptopCode, FaLightbulb, FaBook, FaRobot, FaIndustry, FaFlask, FaRunning, FaBed } from 'react-icons/fa'
import SectionHeader from '../shared/SectionHeader'

const Facilities = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const facilities = [
    {
      icon: FaLaptopCode,
      title: 'Computing Center',
      description: 'Advanced computer labs with latest hardware and software',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaLightbulb,
      title: 'Innovation Lab',
      description: 'Dedicated space for innovation and startup incubation',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: FaBook,
      title: 'Central Library',
      description: 'Extensive collection of books, journals, and digital resources',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: FaRobot,
      title: 'Robotic Center',
      description: 'State-of-the-art robotics and automation laboratory',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FaIndustry,
      title: 'Industry Labs',
      description: 'Collaborative labs with industry-standard equipment',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: FaFlask,
      title: 'Research Centers',
      description: 'Dedicated research facilities across multiple domains',
      color: 'from-teal-500 to-cyan-500',
    },
    {
      icon: FaRunning,
      title: 'Sports Complex',
      description: 'Modern sports facilities for various indoor and outdoor games',
      color: 'from-indigo-500 to-indigo-600',
    },
    {
      icon: FaBed,
      title: 'Hostels',
      description: 'Comfortable accommodation with modern amenities',
      color: 'from-pink-500 to-pink-600',
    },
  ]

  return (
    <section id="facilities" ref={ref} className="site-section site-anchor-offset bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <SectionHeader
            eyebrow="Campus"
            title="World-Class Facilities"
            description="Infrastructure highlights now use the same card language as academic and admissions sections."
          />
        </motion.div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilities.map((facility, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="site-card-soft p-6 transition-all duration-300 transform hover:-translate-y-2 group cursor-pointer border border-gray-100"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${facility.color} mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <facility.icon className="text-white text-3xl" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-primary transition-colors">
                {facility.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {facility.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Facilities
