import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaArrowRight } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import SectionHeader from '../shared/SectionHeader'

const FacilitiesOption2 = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  // Images from Unsplash to act as high-quality placeholders
  const facilities = [
    {
      id: 'library',
      title: 'Central Library',
      description: 'A 4-story knowledge hub with over 100,000 volumes, digital journals, and silent reading zones.',
      image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2670&auto=format&fit=crop',
      span: 'lg:col-span-2 lg:row-span-2', 
    },
    {
      id: 'labs',
      title: 'Advanced Computing Center',
      description: 'NVIDIA GPU accelerated labs for AI, Machine Learning, and Data Science research.',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2670&auto=format&fit=crop',
      span: 'lg:col-span-1 lg:row-span-1',
    },
    {
      id: 'sports',
      title: 'Olympic-Grade Sports Complex',
      description: 'Indoor stadium, fitness center, and multi-sport outdoor grounds.',
      image: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?q=80&w=2670&auto=format&fit=crop',
      span: 'lg:col-span-1 lg:row-span-1',
    },
    {
      id: 'robotics',
      title: 'Robotics & Automation',
      description: 'State-of-the-art center of excellence for mechanical innovation.',
      image: 'https://images.unsplash.com/photo-1485637701894-09819448abde?q=80&w=2670&auto=format&fit=crop',
      span: 'lg:col-span-1 lg:row-span-1',
    },
    {
      id: 'hostels',
      title: 'Student Residences',
      description: 'Modern, fully Wi-Fi enabled hostels with dedicated cafeterias.',
      image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=2669&auto=format&fit=crop',
      span: 'lg:col-span-1 lg:row-span-1',
    },
  ]

  const featuredFacility = facilities[0]
  const supportingFacilities = facilities.slice(1)

  return (
    <section ref={ref} className="py-20 bg-[linear-gradient(180deg,#f8fafc_0%,#eef4f9_100%)] border-y border-gray-100 relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <SectionHeader
              eyebrow="Infrastructure"
              title="World-Class Facilities"
              description="Explore our flagship learning spaces, technology labs, sports zones, and student amenities through a cleaner campus showcase."
              align="left"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <Link to="/facilities" className="site-btn site-btn-primary flex items-center gap-2">
              Virtual Campus Tour <FaArrowRight />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.08)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)]">
              <div className="relative min-h-[320px] lg:min-h-[100%]">
                <img
                  src={featuredFacility.image}
                  alt={featuredFacility.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/20 to-transparent lg:bg-gradient-to-r lg:from-slate-950/15 lg:via-transparent lg:to-transparent"></div>
              </div>

              <div className="p-8 md:p-10 lg:p-12">
                <span className="inline-flex rounded-full bg-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.3em] text-primary">
                  Featured Space
                </span>
                <h3 className="mt-5 text-3xl md:text-4xl font-bold text-slate-950">{featuredFacility.title}</h3>
                <p className="mt-4 text-base leading-7 text-slate-600">{featuredFacility.description}</p>

                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200">
                    <div className="text-xs font-bold uppercase tracking-[0.24em] text-slate-500">Capacity</div>
                    <div className="mt-2 text-lg font-semibold text-slate-900">Large-scale student access</div>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200">
                    <div className="text-xs font-bold uppercase tracking-[0.24em] text-slate-500">Experience</div>
                    <div className="mt-2 text-lg font-semibold text-slate-900">Quiet, digital and collaborative</div>
                  </div>
                </div>

                <Link to="/facilities" className="mt-8 inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary">
                  Explore Campus Spaces <FaArrowRight />
                </Link>
              </div>
            </div>
          </motion.article>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {supportingFacilities.map((facility, index) => (
              <motion.article
                key={facility.id}
                initial={{ opacity: 0, x: 24 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.1 + index * 0.08, duration: 0.45 }}
                className="group flex overflow-hidden rounded-[1.6rem] border border-slate-200 bg-white shadow-[0_18px_40px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_52px_rgba(15,23,42,0.12)]"
              >
                <div className="relative w-32 shrink-0 md:w-36">
                  <img
                    src={facility.image}
                    alt={facility.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center p-5">
                  <div className="text-[11px] font-bold uppercase tracking-[0.24em] text-primary">Campus Highlight</div>
                  <h4 className="mt-2 text-lg font-bold text-slate-900">{facility.title}</h4>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{facility.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

export default FacilitiesOption2
