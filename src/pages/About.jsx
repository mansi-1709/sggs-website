import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaAward, FaCheckCircle, FaTrophy, FaGraduationCap } from 'react-icons/fa'
import PageHero from '../components/shared/PageHero'
import SectionHeader from '../components/shared/SectionHeader'

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const [overviewRef, overviewInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [directorRef, directorInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [highlightsRef, highlightsInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [facilitiesRef, facilitiesInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [achievementsRef, achievementsInView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const highlights = [
    {
      icon: FaAward,
      title: 'NAAC A+ Accredited',
      description: 'Recognized for excellence in education',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaCheckCircle,
      title: 'NBA Approved',
      description: 'All engineering programs accredited',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: FaTrophy,
      title: 'NIRF Ranked',
      description: 'Among top engineering institutes',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: FaGraduationCap,
      title: 'ISO 9001:2015',
      description: 'Quality management certified',
      color: 'from-purple-500 to-purple-600',
    },
  ]

  const facilities = [
    'Modern Computer Labs with 1000+ systems',
    'Central Library with 75,000+ books',
    'Advanced Research Laboratories',
    'Innovation and Incubation Center',
    'High-speed Internet & Wi-Fi Campus',
    'Separate Hostels for Boys & Girls',
    'Sports Complex with Indoor & Outdoor facilities',
    'Auditorium with 1000+ seating capacity',
  ]

  const achievements = [
    {
      number: '400+',
      label: 'Annual Placements',
      description: 'Top companies recruit our students',
    },
    {
      number: '₹45L',
      label: 'Highest Package',
      description: 'Outstanding placement records',
    },
    {
      number: '200+',
      label: 'Research Papers',
      description: 'Published annually by faculty',
    },
    {
      number: '50+',
      label: 'Industry Partners',
      description: 'Collaborations with leading companies',
    },
  ]

  return (
    <div className="site-page">
      <PageHero
        eyebrow="About SGGS"
        title="A clear institutional story, not a disconnected brochure."
        description="SGGS combines academic rigor, research culture, and a strong public-service ethos across four decades of engineering education."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
        stats={[
          { value: '1981', label: 'Established' },
          { value: '46 Acres', label: 'Campus' },
          { value: '400+', label: 'Annual Placements' },
        ]}
      />

      {/* Institute Overview */}
      <section id="overview" ref={overviewRef} className="site-section site-anchor-offset">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={overviewInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="site-card max-w-5xl mx-auto p-8 md:p-12"
          >
            <SectionHeader
              eyebrow="Overview"
              title="Institution Overview"
              description="A summary of the institute's foundation, academic standing, and learner-first philosophy."
            />
            <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
              <p>
                <strong>Shri Guru Gobind Singhji Institute of Engineering and Technology (SGGS IE&T)</strong> was established in 1981 by the Haribhai V. Desai Educational and Scientific Trust. Spread across a sprawling 46-acre lush green campus, SGGS IE&T has emerged as one of the premier technical institutions in Maharashtra and India.
              </p>
              <p>
                Our institute is approved by AICTE, New Delhi, and affiliated to Dr. Babasaheb Ambedkar Marathwada University, Aurangabad. We are proud to be accredited by NAAC with A+ grade and have NBA accreditation for all our engineering programs, which stands testimony to our commitment to quality education.
              </p>
              <p>
                With state-of-the-art infrastructure, experienced faculty, and a student-centric approach, SGGS IE&T provides an ideal environment for academic excellence and holistic development. We offer undergraduate, postgraduate, and doctoral programs in various engineering disciplines.
              </p>
              <p>
                Our commitment to excellence extends beyond academics. We emphasize research, innovation, industry collaboration, and personality development to create well-rounded professionals ready to face global challenges.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Director's Message */}
      <section id="director" ref={directorRef} className="site-section-alt site-anchor-offset">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={directorInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <SectionHeader
              eyebrow="Leadership"
              title="Director's Message"
              description="A consistent institutional voice around excellence, innovation, and industry relevance."
            />
            
            <div className="grid md:grid-cols-3 gap-8 items-start max-w-6xl mx-auto">
              {/* Director Photo */}
              <div className="md:col-span-1">
                <div className="site-card-dark aspect-[3/4] flex items-center justify-center text-white">
                  <div className="text-center">
                    <div className="text-6xl font-bold mb-2">DR</div>
                    <div className="text-xl">Director</div>
                  </div>
                </div>
                <div className="mt-4 text-center">
                  <h3 className="text-xl font-bold text-primary">Dr. [Director Name]</h3>
                  <p className="text-gray-600">Director, SGGS IE&T</p>
                </div>
              </div>

              {/* Message */}
              <div className="md:col-span-2 site-card p-8 md:p-10">
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    Welcome to Shri Guru Gobind Singhji Institute of Engineering and Technology!
                  </p>
                  <p>
                    It gives me immense pleasure to welcome you to our institute, which has been at the forefront of technical education for over four decades. Our journey since 1981 has been marked by continuous growth, innovation, and excellence.
                  </p>
                  <p>
                    At SGGS, we believe in nurturing not just engineers, but leaders, innovators, and responsible citizens. Our curriculum is designed to blend theoretical knowledge with practical skills, ensuring that our students are industry-ready and capable of making meaningful contributions to society.
                  </p>
                  <p>
                    We take pride in our world-class infrastructure, dedicated faculty, strong industry partnerships, and vibrant campus life. Our focus on research, innovation, and entrepreneurship provides students with opportunities to explore their potential and turn their ideas into reality.
                  </p>
                  <p>
                    I invite you to be part of the SGGS family and embark on a transformative educational journey that will shape your future and enable you to achieve your dreams.
                  </p>
                  <p className="font-semibold text-primary">
                    With best wishes for your success.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Highlights */}
      <section id="recognitions" ref={highlightsRef} className="site-section site-anchor-offset">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={highlightsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <SectionHeader
              eyebrow="Recognition"
              title="Accreditations & Recognitions"
              description="The core quality markers that shape institutional trust and academic credibility."
            />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={highlightsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="site-card-soft p-6 text-center transition-all duration-300 hover:-translate-y-2"
              >
                <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br ${item.color} mb-4 shadow-lg`}>
                  <item.icon className="text-white text-3xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section ref={facilitiesRef} className="site-section bg-gradient-to-br from-primary to-blue-700 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={facilitiesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Campus Facilities
            </h2>
            <p className="text-white/90 text-lg max-w-3xl mx-auto">
              World-class infrastructure for an exceptional learning experience
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {facilities.map((facility, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                animate={facilitiesInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm flex items-center space-x-3 hover:bg-white/20 transition-colors"
              >
                <FaCheckCircle className="text-secondary text-xl flex-shrink-0" />
                <span className="font-medium">{facility}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section id="achievements" ref={achievementsRef} className="site-section site-anchor-offset">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={achievementsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <SectionHeader
              eyebrow="Impact"
              title="Our Achievements"
              description="A few signals that show what students, faculty, and industry partners are building together."
            />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={achievementsInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="text-center"
              >
                <div className="site-card-dark text-white p-8 transition-all duration-300 hover:-translate-y-2 mb-4">
                  <div className="text-5xl font-bold mb-2">{item.number}</div>
                  <div className="text-xl font-semibold">{item.label}</div>
                </div>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
