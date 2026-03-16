import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Link } from 'react-router-dom'
import SectionHeader from '../shared/SectionHeader'

const ProgramsOption3 = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [expandedIndex, setExpandedIndex] = useState(0)

  const programs = [
    {
      id: '01',
      title: 'Undergraduate Programs',
      degree: 'B.Tech / B.E.',
      duration: '4 Years',
      description: 'Comprehensive undergraduate education designed to build strong foundations in core engineering principles while fostering creativity and problem-solving skills necessary for the modern technology sector. We offer specializations across 8 critical domains.',
      highlights: ['Computer Science', 'Information Technology', 'Mechanical Engg', 'Civil Engg', 'Electrical Engg', 'Electronics & Telecom', 'Instrumentation', 'Chemical Engg'],
      link: '/academics#ug',
      color: 'bg-primary'
    },
    {
      id: '02',
      title: 'Postgraduate Programs',
      degree: 'M.Tech / MBA',
      duration: '2 Years',
      description: 'Advanced degree programs tailored for depth and specialization. Our postgraduate offerings emphasize industry collaboration, cutting-edge technical proficiencies, and elite management practices to elevate your professional trajectory.',
      highlights: ['Artificial Intelligence', 'Structural Engg', 'Thermal Power', 'VLSI Design', 'Business Administration', 'Data Science'],
      link: '/academics#pg',
      color: 'bg-secondary'
    },
    {
      id: '03',
      title: 'Doctoral Research',
      degree: 'Ph.D.',
      duration: '3-5 Years',
      description: 'Pioneering doctoral research programs that contribute to the global academic community. Researchers benefit from state-approved laboratories, diverse corporate funding, and mentorship from highly cited faculty members.',
      highlights: ['Advanced Materials', 'Machine Learning', 'Renewable Energy', 'Robotics', 'Signal Processing'],
      link: '/academics#phd',
      color: 'bg-gray-800'
    }
  ]

  return (
    <section ref={ref} className="py-24 bg-white border-t border-gray-100">
      <div className="container mx-auto px-4 max-w-6xl">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <SectionHeader
              eyebrow="Academic Excellence"
              title="Programs structural overview"
              description="Review our primary academic ladders. Click on each tier to expand and view core specializations and program details."
              align="left"
            />
          </div>
          <div>
             <Link to="/academics" className="text-primary font-bold hover:text-primary-dark underline underline-offset-4 decoration-2">
               Download Academic Brochure
             </Link>
          </div>
        </div>

        {/* Accordion List */}
        <div className="flex flex-col gap-4">
          {programs.map((program, index) => {
            const isExpanded = expandedIndex === index;
            
            return (
              <motion.div 
                key={program.id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className={`border rounded-xl overflow-hidden transition-all duration-300 ${isExpanded ? 'border-gray-200 shadow-md bg-white' : 'border-gray-100 bg-gray-50 hover:bg-gray-100'}`}
              >
                {/* Accordion Header */}
                <button 
                  onClick={() => setExpandedIndex(isExpanded ? -1 : index)}
                  className="w-full text-left p-6 md:p-8 flex items-center justify-between gap-6"
                >
                   <div className="flex items-center gap-6 md:gap-12">
                      <span className="text-3xl md:text-5xl font-black text-gray-200 font-poppins tabular-nums">
                        {program.id}
                      </span>
                      <div>
                        <h3 className={`text-xl md:text-2xl font-bold font-poppins transition-colors ${isExpanded ? 'text-gray-900' : 'text-gray-700'}`}>
                          {program.title}
                        </h3>
                        <div className="flex items-center gap-3 mt-2 text-sm text-gray-500 font-medium">
                          <span className="bg-gray-200 text-gray-700 px-2 py-0.5 rounded text-xs">{program.degree}</span>
                          <span>&bull;</span>
                          <span>{program.duration}</span>
                        </div>
                      </div>
                   </div>

                   {/* Toggle Icon */}
                   <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all duration-300 flex-shrink-0 ${isExpanded ? 'border-primary text-primary rotate-180 bg-primary/5' : 'border-gray-300 text-gray-400'}`}>
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                   </div>
                </button>

                {/* Accordion Content */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 md:p-8 pt-0 border-t border-gray-100 mt-2">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 pt-6">
                          
                          {/* Description */}
                          <div>
                            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Program Overview</h4>
                            <p className="text-gray-600 leading-relaxed text-lg">
                              {program.description}
                            </p>
                            <Link 
                              to={program.link}
                              className="inline-flex items-center gap-2 mt-6 text-primary font-bold hover:gap-3 transition-all"
                            >
                              Explore Admissions <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                            </Link>
                          </div>

                          {/* Highlights/Tags */}
                          <div>
                            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Key Specializations</h4>
                            <div className="flex flex-wrap gap-2">
                              {program.highlights.map((item, idx) => (
                                <span 
                                  key={idx} 
                                  className="border border-gray-200 bg-gray-50 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:border-gray-300 hover:bg-gray-100 transition-colors"
                                >
                                  {item}
                                </span>
                              ))}
                            </div>
                          </div>

                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default ProgramsOption3
