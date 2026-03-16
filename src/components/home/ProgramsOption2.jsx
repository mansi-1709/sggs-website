import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaGraduationCap, FaUserGraduate, FaFlask } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import SectionHeader from '../shared/SectionHeader'

const ProgramsOption2 = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [activeTab, setActiveTab] = useState(0)

  const programs = [
    {
      icon: FaGraduationCap,
      title: 'Undergraduate (B.Tech)',
      tagline: 'Foundation for Future Innovators',
      description: 'Our B.Tech programs combine rigorous academic theory with practical, hands-on engineering experience. With 8 specialized branches including Computer Science, Mechanical, and Electronics, students are prepared to tackle real-world technological challenges.',
      features: ['4-Year Intensive Curriculum', 'Industry Internships', 'AICTE Approved', 'State-of-the-art Labs'],
      color: 'text-primary',
      bgColor: 'bg-primary/5',
      borderColor: 'border-primary',
      link: '/academics#ug',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2670&auto=format&fit=crop'
    },
    {
      icon: FaUserGraduate,
      title: 'Postgraduate (M.Tech & MBA)',
      tagline: 'Advanced Specialization & Leadership',
      description: 'Elevate your expertise with our M.Tech and MBA programs. Designed for aspiring leaders and domain experts, these programs offer deep dives into specialized engineering fields and business administration with an industry-oriented approach.',
      features: ['2-Year Advanced Studies', 'Research Opportunities', 'Corporate Mentorship', 'Global Perspectives'],
      color: 'text-secondary',
      bgColor: 'bg-secondary/5',
      borderColor: 'border-secondary',
      link: '/academics#pg',
      image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2670&auto=format&fit=crop'
    },
    {
      icon: FaFlask,
      title: 'Doctoral Programs (Ph.D.)',
      tagline: 'Pioneering Research & Innovation',
      description: 'Contribute to the global body of knowledge through our rigorous Ph.D. programs. With expert faculty guidance and access to cutting-edge research facilities, doctoral candidates at SGGS drive innovation across all major engineering disciplines.',
      features: ['Research-Focused', 'Expert Faculty Guides', 'Funding & Grants Support', 'High-Impact Publications'],
      color: 'text-gray-800',
      bgColor: 'bg-gray-100',
      borderColor: 'border-gray-800',
      link: '/academics#phd',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2670&auto=format&fit=crop'
    },
  ]

  return (
    <section ref={ref} className="py-24 bg-gray-50/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <SectionHeader
            eyebrow="Academics"
            title="Academic Programs"
            description="Explore our comprehensive range of AICTE-approved programs designed to shape the next generation of engineering leaders."
            align="center"
          />
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 overflow-hidden">
          
          {/* Tabs Navigation */}
          <div className="w-full lg:w-1/3 bg-gray-50 p-6 border-r border-gray-100 flex flex-col gap-3">
            {programs.map((program, index) => {
              const isActive = activeTab === index;
              return (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={`flex items-center gap-4 p-5 rounded-xl text-left transition-all duration-300 ${
                    isActive 
                      ? `bg-white shadow-md border-l-4 ${program.borderColor}` 
                      : 'hover:bg-gray-100 border-l-4 border-transparent text-gray-500'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${isActive ? program.bgColor + ' ' + program.color : 'bg-gray-200 text-gray-400'}`}>
                    <program.icon className="text-xl" />
                  </div>
                  <div>
                    <h4 className={`font-bold ${isActive ? 'text-gray-900' : 'text-gray-600'}`}>{program.title}</h4>
                    <span className="text-xs font-medium uppercase tracking-wider mt-1 block opacity-70">
                      View Details
                    </span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Tab Content Area */}
          <div className="w-full lg:w-2/3 p-8 lg:p-12 relative min-h-[500px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="h-full flex flex-col"
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${programs[activeTab].bgColor} ${programs[activeTab].color}`}>
                    {programs[activeTab].title.split(' ')[0]}
                  </span>
                </div>

                <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-poppins">
                  {programs[activeTab].title}
                </h3>
                
                <h4 className="text-xl text-gray-500 font-medium mb-6">
                  {programs[activeTab].tagline}
                </h4>

                <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">
                  {programs[activeTab].description}
                </p>

                {/* Features Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {programs[activeTab].features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                         <svg className="w-3 h-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                      </div>
                      <span className="text-gray-700 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-auto pt-8 border-t border-gray-100">
                  <Link
                    to={programs[activeTab].link}
                    className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-gray-800 transition-colors shadow-sm"
                  >
                    Explore Curriculum & Admissions
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  )
}

export default ProgramsOption2
