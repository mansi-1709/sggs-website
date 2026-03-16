import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { FaUsers, FaChalkboardTeacher, FaBriefcase, FaTrophy } from 'react-icons/fa'

const StatsOption2 = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  const stats = [
    {
      icon: FaUsers,
      endValue: 2853,
      label: 'Enrolled Students',
      suffix: '+',
    },
    {
      icon: FaChalkboardTeacher,
      endValue: 171,
      label: 'Faculty Members',
      suffix: '+',
    },
    {
      icon: FaBriefcase,
      endValue: 400,
      label: 'Annual Placements',
      suffix: '+',
    },
    {
      icon: FaTrophy,
      endValue: 45,
      label: 'Years of Excellence',
      suffix: '',
    },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const Counter = ({ endValue, suffix }) => {
    const [count, setCount] = useState(0)

    useEffect(() => {
      if (!isVisible) return

      let startTime
      const duration = 2000
      const startValue = 0

      const animate = (currentTime) => {
        if (!startTime) startTime = currentTime
        const progress = (currentTime - startTime) / duration

        if (progress < 1) {
          setCount(Math.floor(startValue + (endValue - startValue) * progress))
          requestAnimationFrame(animate)
        } else {
          setCount(endValue)
        }
      }

      requestAnimationFrame(animate)
    }, [isVisible, endValue])

    return (
      <span className="text-3xl md:text-4xl font-black text-gray-900 font-poppins tracking-tight">
        {count.toLocaleString()}{suffix}
      </span>
    )
  }

  return (
    <section ref={sectionRef} className="py-12 bg-gray-50 border-y border-gray-100 relative z-20">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white rounded-xl p-5 md:p-6 shadow-[0_2px_10px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-gray-100 transition-all duration-300 flex items-center gap-4 group"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-blue-50 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <stat.icon className="text-xl" />
              </div>
              <div>
                <Counter endValue={stat.endValue} suffix={stat.suffix} />
                <p className="text-xs md:text-sm font-bold text-gray-500 uppercase tracking-wide mt-1">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsOption2
