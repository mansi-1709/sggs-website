import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaGraduationCap, FaUserGraduate, FaFlask } from 'react-icons/fa'
import SectionHeader from '../shared/SectionHeader'

const Programs = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const programs = [
    {
      icon: FaGraduationCap,
      title: 'Undergraduate Programs',
      subtitle: 'B.Tech',
      description: '8+ B.Tech specializations including Computer Science, Mechanical, Civil, Electrical, Electronics & more',
      features: [
        '4-year program',
        'Industry exposure',
        'AICTE approved'
      ],
      color: 'from-primary-500 to-primary-700',
      bgColor: 'bg-blue-50',
      link: '/academics#ug'
    },
    {
      icon: FaUserGraduate,
      title: 'Postgraduate Programs',
      subtitle: 'M.Tech & MBA',
      description: 'Advanced specializations in M.Tech (8 branches) and MBA program with industry-oriented curriculum',
      features: [
        '2-year program',
        'Research opportunities',
        'Industry collaborations'
      ],
      color: 'from-secondary-500 to-secondary-700',
      bgColor: 'bg-orange-50',
      link: '/academics#pg'
    },
    {
      icon: FaFlask,
      title: 'Doctoral Programs',
      subtitle: 'Ph.D.',
      description: 'Ph.D. programs in all engineering disciplines focusing on cutting-edge research and innovation',
      features: [
        'Research-focused',
        'Expert guidance',
        'State-of-art labs'
      ],
      color: 'from-accent-500 to-accent-700',
      bgColor: 'bg-amber-50',
      link: '/academics#phd'
    },
  ]

  return (
    <section ref={ref} className="site-section bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <SectionHeader
            eyebrow="Programs"
            title="Programs Offered"
            description="Choose from our AICTE-approved academic tracks with one card system and one call-to-action style."
          />
        </motion.div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className={`site-card-soft ${program.bgColor} p-8 transition-all duration-300 transform hover:-translate-y-2 group`}
            >
              {/* Icon */}
              <div className={`inline-flex items-center justify-center w-20 h-20 rounded-xl bg-gradient-to-br ${program.color} mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <program.icon className="text-white text-4xl" />
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                {program.title}
              </h3>
              <p className="text-secondary font-semibold mb-4">
                {program.subtitle}
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {program.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {program.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-700">
                    <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Learn More Button */}
              <a 
                href={program.link}
                className={`site-btn block w-full bg-gradient-to-r ${program.color} text-white text-center`}
              >
                Explore {program.subtitle} Programs
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Programs
