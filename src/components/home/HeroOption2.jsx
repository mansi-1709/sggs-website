import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import bannerImage from '../../../homepage/images/banners/1665387599.png'

const HeroOption2 = () => {
  return (
    <div className="relative min-h-[520px] flex items-center overflow-hidden bg-gray-50 pb-12 pt-8">
      {/* Background Image with Light Overlay instead of Dark */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-contain bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${bannerImage})` }}
        ></div>
        <div className="absolute inset-0 bg-white/58"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 p-4">
        <div className="flex flex-col lg:flex-row items-center gap-10">
          
          {/* Main Content Card (Light Glass) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-3/5 bg-white/90 backdrop-blur-md border border-white p-8 md:p-12 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)]"
          >
            <div className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-6 border border-primary/20">
              NAAC A+ Accredited Institution
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Excellence in Engineering & <span className="text-primary">Technology</span>
            </h1>

            <p className="text-lg text-gray-700 mb-8 max-w-2xl leading-relaxed">
              Empowering future engineers through world-class academics, innovative research, and a commitment to holistic development since 1981.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/admissions"
                className="bg-primary hover:bg-primary-dark text-white px-8 py-3.5 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all"
              >
                Apply Now 2026
              </Link>
              <Link
                to="/about"
                className="bg-white text-gray-800 border border-gray-300 hover:border-gray-400 px-8 py-3.5 rounded-lg font-semibold shadow-sm hover:shadow transition-all"
              >
                Discover SGGS
              </Link>
            </div>
          </motion.div>

          {/* Quick Action Boxes (Light Glass) */}
          <div className="w-full lg:w-2/5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white/80 backdrop-blur-md border border-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow group flex items-start gap-4 cursor-pointer"
            >
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                 <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">Campus Life</h3>
                <p className="text-sm text-gray-600 mb-2">Explore our 46-acre lush green campus facilities.</p>
                <span className="text-primary text-sm font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">View Details &rarr;</span>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white/80 backdrop-blur-md border border-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow group flex items-start gap-4 cursor-pointer"
            >
              <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                 <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">Placements</h3>
                <p className="text-sm text-gray-600 mb-2">Exceptional track record with top global recruiters.</p>
                <span className="text-primary text-sm font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">View Records &rarr;</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default HeroOption2
