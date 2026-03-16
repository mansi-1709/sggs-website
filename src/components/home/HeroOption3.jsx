import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import bannerFour from '../../../homepage/images/banners/1665387599.png'

const HeroOption3 = () => {
  return (
    <div className="bg-white pb-12 pt-6">
      <div className="container mx-auto px-4">
        
        {/* Top Announcements / Highight Bar */}
        <div className="bg-gray-50 border-l-4 border-primary px-4 py-3 mb-6 flex flex-col sm:flex-row items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded uppercase animate-pulse">Update</span>
            <p className="text-sm font-medium text-gray-800">Admissions for academic year 2026-27 are now open. Apply online.</p>
          </div>
          <Link to="/admissions" className="text-sm text-primary font-semibold hover:underline mt-2 sm:mt-0">Read More</Link>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Main Hero Section (Image + Title Overlay) */}
          <div className="w-full lg:w-3/4 relative">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative h-[360px] lg:h-[430px] rounded-sm overflow-hidden shadow-lg group bg-slate-100"
            >
              <img 
                src={bannerFour} 
                alt="SGGS Campus" 
                className="w-full h-full object-contain"
              />
              {/* Gradient overlay for official text placement */}
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/78 via-gray-900/28 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <span className="text-secondary font-bold tracking-widest uppercase text-sm mb-2 block">Institution of Eminence</span>
                <h1 className="text-white text-3xl md:text-5xl font-bold leading-tight font-poppins mb-4">
                  Shaping the Innovators <br className="hidden md:block" />of Tomorrow
                </h1>
                <p className="text-gray-200 text-lg max-w-2xl mb-6 hidden md:block">
                  Committed to creation of knowledge, innovation in technology, and serving the society through research and engineering excellence.
                </p>
                <Link to="/about" className="inline-block border-2 border-white text-white hover:bg-white hover:text-gray-900 px-6 py-2.5 font-semibold transition-colors duration-300">
                  Explore SGGS
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Right Side Quick Links / Official Notices */}
          <div className="w-full lg:w-1/4 flex flex-col gap-6">
            
            {/* Quick Link Box 1 */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-primary p-6 text-white shadow-md hover:shadow-lg transition-shadow relative overflow-hidden"
            >
              {/* Subtle background pattern */}
              <div className="absolute -right-4 -bottom-4 opacity-10">
                <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 20 20"><path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 8.56l-1.02.438a1 1 0 000 1.838l7 3a1 1 0 00.788 0l7-3a1 1 0 000-1.838l-1.02-.438-5.586 2.394a3 3 0 01-2.364 0L3.31 8.56zm1.096 4.908l-1.02.438a1 1 0 000 1.838l7 3a1 1 0 00.788 0l7-3a1 1 0 000-1.838l-1.02-.438-5.586 2.394a3 3 0 01-2.364 0L4.406 13.468z"></path></svg>
              </div>
              <h3 className="text-xl font-bold mb-2 relative z-10">Academic Programs</h3>
              <p className="text-sm text-blue-100 mb-4 relative z-10">B.Tech, M.Tech & Ph.D admissions and curriculum.</p>
              <Link to="/academics" className="text-sm font-semibold uppercase tracking-wider hover:text-secondary inline-flex items-center gap-1 relative z-10">
                View Programs <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
              </Link>
            </motion.div>

            {/* Quick Link Box 2 */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-gray-50 border border-gray-200 p-6 text-gray-800 shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="text-xl font-bold mb-2 text-primary">Research & Innovation</h3>
              <p className="text-sm text-gray-600 mb-4">Centers of excellence, patents, and publications.</p>
              <Link to="/research" className="text-sm font-semibold text-primary uppercase tracking-wider hover:text-secondary inline-flex items-center gap-1">
                Explore Research <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
              </Link>
            </motion.div>

             {/* Quick Link Box 3 */}
             <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-gray-50 border border-gray-200 p-6 text-gray-800 shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="text-xl font-bold mb-2 text-primary">Campus Placements</h3>
              <p className="text-sm text-gray-600 mb-4">Corporate relations and career development.</p>
              <Link to="/placements" className="text-sm font-semibold text-primary uppercase tracking-wider hover:text-secondary inline-flex items-center gap-1">
                Placement Cell <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
              </Link>
            </motion.div>

          </div>
        </div>

      </div>
    </div>
  )
}

export default HeroOption3
