import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { FaUsers, FaChalkboardTeacher, FaBriefcase, FaTrophy } from 'react-icons/fa'

const StatsCounter = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  const stats = [
    {
      icon: FaUsers,
      endValue: 2853,
      label: 'Students',
      suffix: '+',
      color: 'from-primary to-primary-600',
    },
    {
      icon: FaChalkboardTeacher,
      endValue: 171,
      label: 'Faculty Members',
      suffix: '+',
      color: 'from-primary to-primary-700',
    },
    {
      icon: FaBriefcase,
      endValue: 400,
      label: 'Annual Placements',
      suffix: '+',
      color: 'from-accent to-accent-600',
    },
    {
      icon: FaTrophy,
      endValue: 45,
      label: 'Years of Excellence',
      suffix: '',
      color: 'from-primary-600 to-primary-800',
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
      <span className="text-5xl md:text-6xl font-bold">
        {count.toLocaleString()}{suffix}
      </span>
    )
  }

  return (
    <section ref={sectionRef} className="py-16 md:py-20 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${stat.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon className="text-white text-3xl" />
              </div>
              <div className="mb-2">
                <Counter endValue={stat.endValue} suffix={stat.suffix} />
              </div>
              <p className="text-gray-600 font-medium text-lg">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsCounter
