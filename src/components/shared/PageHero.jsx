import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaChevronRight, FaHome } from 'react-icons/fa'

const PageHero = ({ eyebrow, title, description, breadcrumbs, stats = [] }) => {
  return (
    <section className="site-hero">
      <div className="site-hero-pattern" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="site-hero-panel">
          <div className="flex flex-wrap items-center gap-2 text-sm text-white/70">
            {breadcrumbs.map((item, index) => (
              <div key={item.label} className="flex items-center gap-2">
                {index === 0 && <FaHome className="text-xs" />}
                {item.to ? (
                  <Link to={item.to} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-white font-semibold">{item.label}</span>
                )}
                {index < breadcrumbs.length - 1 && <FaChevronRight className="text-[10px] text-white/45" />}
              </div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <span className="site-eyebrow mt-8 inline-flex">{eyebrow}</span>
            <h1 className="mt-5 text-4xl md:text-6xl font-semibold text-white tracking-tight">{title}</h1>
            <p className="mt-5 max-w-3xl text-base md:text-xl text-white/82 leading-8">{description}</p>
          </motion.div>

          {stats.length > 0 && (
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="site-hero-stat">
                  <div className="text-2xl md:text-3xl font-semibold text-white">{stat.value}</div>
                  <div className="mt-1 text-sm uppercase tracking-[0.18em] text-white/55">{stat.label}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default PageHero