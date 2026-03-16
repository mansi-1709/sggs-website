import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaLinkedinIn, FaArrowRight, FaArrowLeft, FaAward } from 'react-icons/fa'

const AlumniOption3 = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [activeIndex, setActiveIndex] = useState(0)

  // Using high-quality placeholder images for the editorial look
  const alumni = [
    {
      id: 1,
      name: 'Dr. Tarendra Lakhankar',
      position: 'Founder & CEO',
      company: 'Tech Innovations Ltd',
      batch: '1995',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2574&auto=format&fit=crop',
      quote: "The meticulous engineering curriculum at SGGS gave me the framework to solve complex, real-world problems. It was here that I learned that true innovation requires both deep technical knowledge and the courage to think beyond conventional boundaries.",
      highlight: 'Built a billion-rupee company from scratch, employing over 500 engineers worldwide.',
    },
    {
      id: 2,
      name: 'Priyanka Dunk',
      position: 'Lead Propulsion Engineer',
      company: 'Airbus Space',
      batch: '2012',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2576&auto=format&fit=crop',
      quote: "Working in aerospace requires zero margin for error. The rigorous standards and global perspective instilled in me during my time at SGGS prepared me perfectly for the international stage. I'm honored to carry the institute's legacy forward.",
      highlight: 'Key designer for the next-generation propulsion systems for commercial aviation.',
    },
    {
      id: 3,
      name: 'Dr. Disha Patel',
      position: 'Associate Professor',
      company: 'MIT, Massachusetts',
      batch: '2008',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=2561&auto=format&fit=crop',
      quote: "The faculty at SGGS didn't just teach me engineering; they taught me how to question, research, and discover. As an educator myself now, I strive to recreate that exact environment of intellectual curiosity for my own students.",
      highlight: 'Published over 50 peer-reviewed papers in top-tier international journals on quantum computing.',
    }
  ]

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % alumni.length)
  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + alumni.length) % alumni.length)

  return (
    <section ref={ref} className="bg-white border-y border-gray-100 overflow-hidden">
      <div className="flex flex-col lg:flex-row min-h-[520px] xl:min-h-[580px]">
        
        {/* Left Side: High-Quality Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 1.05 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1 }}
          className="w-full lg:w-[40%] relative min-h-[280px] md:min-h-[320px] lg:min-h-full bg-gradient-to-br from-slate-100 to-slate-200 p-5 md:p-6 lg:p-8"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.7 }}
              className="relative h-full min-h-[240px] md:min-h-[280px] lg:min-h-[430px] overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.16)]"
            >
              <img
                src={alumni[activeIndex].image}
                alt={alumni[activeIndex].name}
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/10"></div>
            </motion.div>
          </AnimatePresence>
          
          {/* Mobile Overlay Text (hidden on desktop) */}
          <div className="absolute bottom-6 left-6 right-6 lg:hidden z-10 text-white">
            <h3 className="text-3xl font-bold">{alumni[activeIndex].name}</h3>
            <p className="text-gray-200 mt-1">{alumni[activeIndex].position} at {alumni[activeIndex].company}</p>
          </div>
        </motion.div>

        {/* Right Side: Editorial Content */}
        <div className="w-full lg:w-[60%] flex flex-col justify-center px-6 py-10 md:px-12 lg:px-16 xl:px-20 bg-white relative">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-secondary font-bold tracking-widest uppercase text-sm mb-4 block">Distinguished Alumni</span>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                {/* Desktop Header */}
                <div className="hidden lg:block mb-8">
                  <h2 className="text-4xl lg:text-5xl font-black text-gray-900 font-poppins mb-2 tracking-tight">
                    {alumni[activeIndex].name}
                  </h2>
                  <div className="flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-gray-500">
                    <span className="text-primary">{alumni[activeIndex].position}</span>
                    <span>•</span>
                    <span>{alumni[activeIndex].company}</span>
                    <span>•</span>
                    <span className="bg-gray-100 px-2 py-1 rounded text-gray-600">Class of '{alumni[activeIndex].batch.slice(2)}</span>
                  </div>
                </div>

                {/* The Quote */}
                <blockquote className="text-xl md:text-2xl lg:text-[1.75rem] leading-snug font-serif text-gray-800 mb-10 border-l-4 border-primary pl-6 py-2">
                  "{alumni[activeIndex].quote}"
                </blockquote>

                {/* Highlight/Achievement */}
                <div className="flex items-start gap-4 p-5 bg-gray-50 rounded-xl border border-gray-100 mb-10">
                  <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center flex-shrink-0 text-secondary">
                    <FaAward className="text-xl" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-1">Career Highlight</span>
                    <p className="text-gray-700 font-medium text-sm md:text-base leading-relaxed">
                      {alumni[activeIndex].highlight}
                    </p>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

            {/* Navigation and Social Controls */}
            <div className="flex items-center justify-between pt-8 border-t border-gray-100">
              <div className="flex gap-2">
                <button 
                  onClick={prevSlide}
                  className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-primary transition-all group"
                >
                  <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
                </button>
                <button 
                  onClick={nextSlide}
                  className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-primary transition-all group"
                >
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-sm font-bold text-gray-400">
                  <span className="text-gray-900">{activeIndex + 1}</span> / {alumni.length}
                </div>
                <a href="#linkedin" className="text-gray-400 hover:text-[#0077b5] transition-colors p-2">
                  <FaLinkedinIn className="text-2xl" />
                </a>
              </div>
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  )
}

export default AlumniOption3
