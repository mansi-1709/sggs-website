import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Link } from 'react-router-dom'
import directorImage from '../../../homepage/images/logos/director.jpg'

const AboutSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.15,
  })

  const features = [
    {
      title: 'A+ Grade',
      subtitle: 'NAAC Accredited',
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
    },
    {
      title: 'Top Ranked',
      subtitle: 'NIRF Institution',
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    },
    {
      title: '46 Acres',
      subtitle: 'Green Campus',
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    },
    {
      title: '100% Grant',
      subtitle: 'Govt. of Maharashtra',
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    }
  ]

  return (
    <section ref={ref} className="py-24 bg-white relative overflow-hidden">
      {/* Light strict patterned background for official feel */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col xl:flex-row gap-16 items-center">
          
          {/* Left Content Area */}
          <div className="w-full xl:w-7/12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="h-px w-12 bg-primary"></div>
                <span className="text-secondary font-bold tracking-widest uppercase text-sm">Institution Overview</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight font-poppins">
                Shri Guru Gobind Singhji <br className="hidden md:block"/>
                <span className="text-primary font-light">Institute of Engineering & Technology</span>
              </h2>
              
              <div className="prose prose-lg text-gray-600 mb-10">
                <p className="leading-relaxed">
                  Established in 1981 in Nanded, Maharashtra, SGGS Institute of Engineering and Technology is recognized globally as a premier institution in technical education, research, and technology transfer.
                </p>
                <p className="leading-relaxed mt-4">
                  Fully aided by the Government of Maharashtra, our autonomous institute blends rigorous academic programs with state-of-the-art infrastructure, fostering an environment where innovation thrives across our sprawling 46-acre green campus.
                </p>
              </div>

              {/* Feature Boxes */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                    className="group border border-gray-100 bg-gray-50/50 p-5 rounded-xl hover:bg-white hover:border-primary/20 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all duration-300 relative overflow-hidden"
                  >
                    {/* Hover accent line */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                    
                    <div className="w-10 h-10 rounded-lg bg-blue-50 text-primary flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        {feature.icon}
                      </svg>
                    </div>
                    <div className="text-xl font-bold text-gray-900 mb-1">{feature.title}</div>
                    <div className="text-sm text-gray-500 font-medium">{feature.subtitle}</div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.7 }}
              >
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center gap-2 bg-white text-primary border-2 border-primary hover:bg-primary hover:text-white px-8 py-3.5 rounded-lg font-bold transition-all duration-300 shadow-sm hover:shadow-md"
                >
                  Read Full History
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </Link>
              </motion.div>

            </motion.div>
          </div>

          {/* Right Image Area */}
          <div className="w-full xl:w-5/12 relative flex items-center justify-center pt-10 xl:pt-0">
             <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-64 md:w-80"
             >
                {/* Official framing for the image */}
                <div className="absolute -inset-4 bg-gray-100 rounded-2xl transform rotate-3 -z-10"></div>
                <div className="absolute -inset-4 bg-primary/5 rounded-2xl transform -rotate-2 -z-10"></div>
                
                <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white border-8 border-white group">
                  <div className="absolute inset-0 bg-primary/20 mix-blend-overlay group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none"></div>
                  <img
                    src={directorImage}
                    alt="Director / Institution"
                    className="w-full aspect-[4/5] object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Floating Est badge */}
                  <div className="absolute bottom-6 right-6 z-20 bg-white/90 backdrop-blur-sm px-6 py-4 rounded-xl shadow-lg border border-gray-100 text-center">
                    <div className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">Since</div>
                    <div className="text-3xl font-black text-primary font-poppins">1981</div>
                  </div>
                </div>
             </motion.div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default AboutSection
