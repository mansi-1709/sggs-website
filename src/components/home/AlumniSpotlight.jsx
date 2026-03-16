import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaChevronLeft, FaChevronRight, FaLinkedin, FaQuoteLeft } from 'react-icons/fa'

const AlumniSpotlight = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })
  const [currentIndex, setCurrentIndex] = useState(0)

  const alumni = [
    {
      name: 'Dr. Tarendra Lakhankar',
      position: 'Founder & CEO',
      company: 'Rs. 1000 Cr. Tech Company',
      batch: 'Batch of 1995',
      quote: 'SGGS provided me with the foundation and mindset to think big. The values and technical expertise I gained here have been instrumental in my entrepreneurial journey.',
      achievement: 'Built a billion-rupee company from scratch',
      gradient: 'from-blue-600 to-purple-600',
    },
    {
      name: 'Priyanka Dunk',
      position: 'Senior Engineer',
      company: 'Airbus Germany',
      batch: 'Batch of 2012',
      quote: 'The rigorous training and global perspective at SGGS prepared me to work in one of the world\'s leading aerospace companies. I\'m proud to represent SGGS on the global stage.',
      achievement: 'Working on next-gen aircraft design',
      gradient: 'from-green-600 to-teal-600',
    },
    {
      name: 'Dr. Disha Patel',
      position: 'Associate Professor',
      company: 'MIT, USA',
      batch: 'Batch of 2008',
      quote: 'SGGS nurtured my passion for research and innovation. Today, as I mentor students at MIT, I carry forward the same dedication to excellence that my professors showed me.',
      achievement: 'Published 50+ research papers',
      gradient: 'from-orange-600 to-red-600',
    },
  ]

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % alumni.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + alumni.length) % alumni.length)
  }

  return (
    <section ref={ref} className="py-16 md:py-24 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Alumni Spotlight
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Celebrating the success stories of our distinguished alumni making an impact globally
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="max-w-5xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl border border-white/20"
            >
              <FaQuoteLeft className="text-5xl text-secondary mb-6" />
              
              <div className="grid md:grid-cols-3 gap-8">
                {/* Profile */}
                <div className="md:col-span-1 text-center md:text-left">
                  <div className={`w-32 h-32 mx-auto md:mx-0 rounded-full bg-gradient-to-br ${alumni[currentIndex].gradient} flex items-center justify-center text-4xl font-bold mb-4 shadow-xl`}>
                    {alumni[currentIndex].name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{alumni[currentIndex].name}</h3>
                  <p className="text-secondary font-semibold mb-1">{alumni[currentIndex].position}</p>
                  <p className="text-gray-300 mb-2">{alumni[currentIndex].company}</p>
                  <p className="text-sm text-gray-400 mb-4">{alumni[currentIndex].batch}</p>
                  <button className="text-white hover:text-secondary transition-colors">
                    <FaLinkedin className="text-3xl" />
                  </button>
                </div>

                {/* Quote & Achievement */}
                <div className="md:col-span-2">
                  <p className="text-lg text-gray-200 leading-relaxed mb-6 italic">
                    "{alumni[currentIndex].quote}"
                  </p>
                  <div className="bg-secondary/20 border-l-4 border-secondary p-4 rounded-lg">
                    <p className="text-sm text-gray-300">
                      <strong className="text-white">Key Achievement:</strong> {alumni[currentIndex].achievement}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-4 rounded-full transition-all duration-300 group"
            aria-label="Previous alumni"
          >
            <FaChevronLeft className="text-xl group-hover:scale-125 transition-transform" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-4 rounded-full transition-all duration-300 group"
            aria-label="Next alumni"
          >
            <FaChevronRight className="text-xl group-hover:scale-125 transition-transform" />
          </button>

          {/* Dots */}
          <div className="flex justify-center space-x-3 mt-8">
            {alumni.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`transition-all duration-300 rounded-full ${
                  currentIndex === index
                    ? 'w-12 h-3 bg-secondary'
                    : 'w-3 h-3 bg-white/50 hover:bg-white/75'
                }`}
                aria-label={`Go to alumni ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AlumniSpotlight
