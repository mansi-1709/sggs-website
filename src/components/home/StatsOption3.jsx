import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const StatsOption3 = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  const stats = [
    { endValue: 2853, label: 'Students', suffix: '+' },
    { endValue: 171, label: 'Faculty', suffix: '+' },
    { endValue: 400, label: 'Placements', suffix: '+' },
    { endValue: 45, label: 'Years', suffix: '' },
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
      <span className="text-3xl lg:text-5xl font-black text-gray-900 font-poppins tracking-tighter block mb-1">
        {count.toLocaleString()}{suffix}
      </span>
    )
  }

  return (
    <section ref={sectionRef} className="py-8 bg-white relative z-20">
      <div className="container mx-auto px-4 max-w-5xl">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={isVisible ? { opacity: 1, y: 0 } : {}}
           transition={{ duration: 0.6 }}
           className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-gray-100 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between divide-y-2 md:divide-y-0 md:divide-x-2 divide-gray-100"
        >
          {stats.map((stat, index) => (
            <div key={index} className="w-full md:w-1/4 py-4 md:py-0 text-center px-4">
              <Counter endValue={stat.endValue} suffix={stat.suffix} />
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default StatsOption3
