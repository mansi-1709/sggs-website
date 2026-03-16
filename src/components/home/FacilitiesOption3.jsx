import { useState, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaChevronRight, FaChevronLeft } from 'react-icons/fa'
import SectionHeader from '../shared/SectionHeader'

const FacilitiesOption3 = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const sliderRef = useRef(null)

  const facilities = [
    { title: 'Central Library', category: 'Knowledge Hub', image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2670&auto=format&fit=crop' },
    { title: 'AI & GPU Lab', category: 'Computing', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2670&auto=format&fit=crop' },
    { title: 'Robotics Center', category: 'Innovation', image: 'https://images.unsplash.com/photo-1485637701894-09819448abde?q=80&w=2670&auto=format&fit=crop' },
    { title: 'Sports Arena', category: 'Athletics', image: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?q=80&w=2670&auto=format&fit=crop' },
    { title: 'Auditorium', category: 'Events', image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=2670&auto=format&fit=crop' },
  ]

  const scrollLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -400, behavior: 'smooth' })
    }
  }

  const scrollRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: 400, behavior: 'smooth' })
    }
  }

  return (
    <section ref={ref} className="py-16 bg-white overflow-hidden relative">
      <div className="container mx-auto px-4 max-w-7xl mb-10 flex justify-between items-end">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={inView ? { opacity: 1, y: 0 } : {}}
           transition={{ duration: 0.6 }}
           className="w-full md:w-2/3"
        >
          <SectionHeader
            eyebrow="Campus Tour"
            title="Premium Infrastructure"
            description="Swipe through our world-class facilities ranging from automated libraries to Olympic-standard athletic grounds."
            align="left"
          />
        </motion.div>
        
        {/* Navigation Controls */}
        <div className="hidden md:flex gap-3">
          <button 
            onClick={scrollLeft}
            className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-primary hover:border-primary transition-all shadow-sm"
          >
            <FaChevronLeft />
          </button>
          <button 
            onClick={scrollRight}
            className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-primary hover:border-primary transition-all shadow-sm"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>

      {/* Horizontal Slider */}
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="w-full relative"
      >
        <div 
          ref={sliderRef}
          className="flex gap-5 overflow-x-auto pb-6 pt-3 px-4 scrollbar-hide snap-x md:px-0 md:pl-[max(1rem,calc((100vw-80rem)/2))] mr-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {facilities.map((facility, index) => (
            <div 
              key={index} 
              className="relative w-[78vw] md:w-[360px] lg:w-[400px] h-[280px] md:h-[360px] flex-shrink-0 rounded-2xl overflow-hidden group snap-center md:snap-start cursor-grab active:cursor-grabbing hover:shadow-xl transition-shadow"
            >
              {/* Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                style={{ backgroundImage: `url(${facility.image})` }}
              ></div>
              
              {/* Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>

              {/* Text overlays */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <span className="text-secondary font-bold tracking-widest uppercase text-xs mb-2">
                  {facility.category}
                </span>
                <h3 className="text-2xl md:text-[1.75rem] font-bold text-white font-poppins mb-1 transition-transform transform group-hover:-translate-y-2 duration-300">
                  {facility.title}
                </h3>
              </div>

              {/* Hover icon */}
              <div className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
                <FaChevronRight className="w-5 h-5" />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default FacilitiesOption3
