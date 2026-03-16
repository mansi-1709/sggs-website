import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaArrowRight } from 'react-icons/fa'
import SectionHeader from '../shared/SectionHeader'

const NewsEvents = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const news = [
    {
      title: 'Record Placement Season 2025-26',
      description: 'Over 400+ students placed in top companies with highest package of ₹45 LPA. Outstanding performance by Computer Science department.',
      category: 'Placement',
      date: 'March 5, 2026',
      image: 'gradient-1',
    },
    {
      title: 'International Research Conference Success',
      description: 'SGGS hosts successful IEEE conference with 200+ research papers and speakers from 15 countries.',
      category: 'Research',
      date: 'February 28, 2026',
      image: 'gradient-2',
    },
    {
      title: 'Campus to Corporate Program Launch',
      description: 'New industry readiness program launched in collaboration with leading tech companies for final year students.',
      category: 'Training',
      date: 'February 20, 2026',
      image: 'gradient-3',
    },
  ]

  const gradients = {
    'gradient-1': 'from-blue-500 via-purple-500 to-pink-500',
    'gradient-2': 'from-green-500 via-teal-500 to-cyan-500',
    'gradient-3': 'from-orange-500 via-red-500 to-pink-500',
  }

  return (
    <section id="news-events" ref={ref} className="site-section-alt site-anchor-offset">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <SectionHeader
            eyebrow="Updates"
            title="News & Events"
            description="Recent academic, placement, and campus updates presented with the same card and action treatment used across the site."
          />
        </motion.div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="site-card overflow-hidden transition-all duration-300 transform hover:-translate-y-2 group cursor-pointer"
            >
              {/* Image Placeholder */}
              <div className={`h-48 bg-gradient-to-br ${gradients[item.image]} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
                <span className="relative text-white font-bold text-4xl opacity-50">NEWS</span>
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-4 py-2 rounded-full text-sm font-semibold">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-gray-500 text-sm mb-2">{item.date}</p>
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-secondary transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {item.description}
                </p>
                <button className="site-btn-text group-hover:gap-3 gap-2 transition-all">
                  Read More
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-12"
        >
          <button className="site-btn site-btn-primary">
            View All News & Events
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default NewsEvents
