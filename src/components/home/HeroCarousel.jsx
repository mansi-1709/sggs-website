import { motion } from 'framer-motion'
import bannerOne from '../../../homepage/images/banners/1665387599.png'
import bannerTwo from '../../../homepage/images/banners/1665387599.png'
import bannerThree from '../../../homepage/images/banners/1671861047.png'
import bannerFour from '../../../homepage/images/banners/1771817002.webp'
import bannerFive from '../../../homepage/images/banners/1773221678.webp'

const HeroCarousel = () => {
  const currentSlide = 0

  const slides = [
    {
      id: 1,
      title: 'Excellence in Engineering Education Since 1981',
      subtitle: 'Empowering Future Engineers & Innovators',
      image: bannerOne,
      badge: 'EST. 1981',
      description: 'A government-aided autonomous institute shaping future-ready engineers through academics, innovation, and values.',
      ctaPrimary: { text: 'Apply Now', link: '/admissions' },
      ctaSecondary: { text: 'Virtual Tour', link: '/gallery' }
    },
    {
      id: 2,
      title: 'World-Class Infrastructure & Facilities',
      subtitle: 'State-of-the-art labs, library, and research centers',
      image: bannerTwo,
      badge: '46 Acres Campus',
      description: 'Modern infrastructure with well-equipped laboratories, collaborative learning spaces, and a vibrant campus ecosystem.',
      ctaPrimary: { text: 'Explore Campus', link: '/about' },
      ctaSecondary: null
    },
    {
      id: 3,
      title: '400+ Students Placed Annually',
      subtitle: 'Top recruiters from IT, Core & Management sectors',
      image: bannerThree,
      badge: '95% Placement',
      description: 'Strong placement support, industry alignment, and focused training help students secure roles in leading organizations.',
      ctaPrimary: { text: 'View Placements', link: '/placements' },
      ctaSecondary: null
    },
    {
      id: 4,
      title: 'Research & Innovation Hub',
      subtitle: 'Centers of Excellence in cutting-edge technologies',
      image: bannerFour,
      badge: 'NAAC A+ Grade',
      description: 'Interdisciplinary research initiatives and innovation-focused activities create meaningful impact for society and industry.',
      ctaPrimary: { text: 'Discover Research', link: '/research' },
      ctaSecondary: null
    },
    {
      id: 5,
      title: 'Join Our Legacy of 45 Years',
      subtitle: 'Be part of SGGS family - Where dreams take flight',
      image: bannerFive,
      badge: '10,000+ Alumni',
      description: 'Join a trusted institution with decades of excellence, accomplished alumni, and a forward-looking academic culture.',
      ctaPrimary: { text: 'About Us', link: '/about' },
      ctaSecondary: null
    }
  ]

  return (
    <div className="relative h-[380px] md:h-[450px] lg:h-[500px] overflow-hidden bg-slate-900">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="absolute inset-0"
      >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-contain bg-center bg-no-repeat"
            style={{ 
              backgroundImage: `url(${slides[currentSlide].image})`,
            }}
          >
            {/* Dark Overlay for better text readability */}
            <div className="absolute inset-0 bg-black/28"></div>
          </div>

          {/* Content */}
          <div className="relative h-full flex items-center">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="max-w-4xl"
              >
                <motion.div
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  className="inline-block bg-primary/90 backdrop-blur-sm px-5 py-2 rounded-lg mb-6 border-l-4 border-accent"
                >
                  <span className="text-white font-semibold text-sm md:text-base">
                    🏆 {slides[currentSlide].badge}
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight font-poppins"
                >
                  {slides[currentSlide].title}
                </motion.h1>

                <motion.p
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                  className="text-lg md:text-2xl text-white mb-3 font-semibold font-inter"
                >
                  {slides[currentSlide].subtitle}
                </motion.p>

                <motion.p
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.7, duration: 0.8 }}
                  className="text-base md:text-lg text-white/90 mb-8 max-w-2xl font-inter"
                >
                  {slides[currentSlide].description}
                </motion.p>

                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.8 }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <a
                    href={slides[currentSlide].ctaPrimary.link}
                    className="bg-secondary hover:bg-secondary-600 text-white px-8 py-4 rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 text-center"
                  >
                    {slides[currentSlide].ctaPrimary.text}
                  </a>
                  
                  {slides[currentSlide].ctaSecondary && (
                    <a
                      href={slides[currentSlide].ctaSecondary.link}
                      className="bg-white/10 backdrop-blur-sm hover:bg-white hover:text-primary-900 text-white border-2 border-white px-8 py-4 rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 text-center"
                    >
                      {slides[currentSlide].ctaSecondary.text}
                    </a>
                  )}
                </motion.div>
              </motion.div>
            </div>
          </div>
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/35 to-transparent"></div>
    </div>
  )
}

export default HeroCarousel
