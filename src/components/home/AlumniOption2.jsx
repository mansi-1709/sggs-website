import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaLinkedinIn, FaQuoteLeft } from 'react-icons/fa'
import SectionHeader from '../shared/SectionHeader'

const AlumniOption2 = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const alumni = [
    {
      id: 1,
      name: 'Dr. Tarendra Lakhankar',
      position: 'Founder & CEO',
      company: 'Rs. 1000 Cr. Tech Company',
      batch: '1995',
      quote: 'SGGS provided me with the foundation and mindset to think big. The values and technical expertise I gained here have been instrumental in my entrepreneurial journey.',
      achievement: 'Built a billion-rupee company from scratch',
      color: 'bg-blue-600',
    },
    {
      id: 2,
      name: 'Priyanka Dunk',
      position: 'Senior Engineer',
      company: 'Airbus Germany',
      batch: '2012',
      quote: 'The rigorous training and global perspective at SGGS prepared me to work in one of the world\'s leading aerospace companies. I\'m proud to represent SGGS globally.',
      achievement: 'Key designer for next-gen commercial aircraft',
      color: 'bg-teal-600',
    },
    {
      id: 3,
      name: 'Dr. Disha Patel',
      position: 'Associate Professor',
      company: 'MIT, USA',
      batch: '2008',
      quote: 'SGGS nurtured my passion for research and innovation. Today, as I mentor students, I carry forward the same dedication to excellence that my professors showed me.',
      achievement: 'Published 50+ tier-1 research papers',
      color: 'bg-red-600',
    },
  ]

  return (
    <section ref={ref} className="py-24 bg-gray-50 border-t border-gray-100 relative">
      <div className="container mx-auto px-4 max-w-7xl">
        
        <motion.div
           initial={{ opacity: 0, y: -20 }}
           animate={inView ? { opacity: 1, y: 0 } : {}}
           transition={{ duration: 0.6 }}
           className="mb-16 max-w-3xl mx-auto text-center"
        >
          <SectionHeader
            eyebrow="Our Pride"
            title="Alumni Network"
            description="Discover how our graduates are shaping industries, leading innovations, and making a global impact across top-tier organizations."
            align="center"
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {alumni.map((person, index) => (
            <motion.div
              key={person.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group bg-white rounded-2xl p-8 border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 flex flex-col h-full relative overflow-hidden"
            >
              {/* Decorative top border */}
              <div className={`absolute top-0 left-0 w-full h-1 ${person.color} opacity-80`}></div>
              
              {/* Header: Avatar & Info */}
              <div className="flex items-start gap-5 mb-6">
                <div className={`w-16 h-16 rounded-xl flex-shrink-0 flex items-center justify-center text-white text-xl font-bold ${person.color} shadow-md`}>
                  {person.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">{person.name}</h3>
                  <p className="text-sm font-semibold text-primary mb-1 mt-1">{person.position}</p>
                  <div className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-widest">
                    <span>{person.company}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                    <span>Class of '{person.batch.slice(2)}</span>
                  </div>
                </div>
              </div>

              {/* Quote Body */}
              <div className="flex-grow mb-6 relative z-10">
                <FaQuoteLeft className="text-3xl text-gray-100 absolute -top-2 -left-2 -z-10" />
                <p className="text-gray-600 leading-relaxed text-sm relative z-20">
                  "{person.quote}"
                </p>
              </div>

              {/* Footer: Achievement & Social */}
              <div className="pt-5 border-t border-gray-100 flex items-center justify-between mt-auto">
                <div className="max-w-[80%]">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-1">Key Achievement</span>
                  <p className="text-sm font-semibold text-gray-800 line-clamp-1">{person.achievement}</p>
                </div>
                <a href="#linkedin" className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                  <FaLinkedinIn />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default AlumniOption2
