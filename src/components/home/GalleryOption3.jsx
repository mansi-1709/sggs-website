import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaArrowRight, FaCamera, FaPlay } from 'react-icons/fa'
import galleryOne from '../../../homepage/images/gallery/1743583965.webp'
import galleryTwo from '../../../homepage/images/gallery/1743583975.webp'
import galleryThree from '../../../homepage/images/gallery/1743583988.webp'
import galleryFour from '../../../homepage/images/gallery/1743584016.webp'
import galleryFive from '../../../homepage/images/gallery/1743584025.webp'
import gallerySix from '../../../homepage/images/gallery/1743584041.webp'

const GalleryOption3 = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [activeIndex, setActiveIndex] = useState(0)

  const galleryItems = [
    { title: 'Convocation Ceremony at the Main Auditorium', category: 'Academic', image: galleryOne, summary: 'Ceremonial moments that define the institute’s proudest academic milestones.', type: 'Photo Story' },
    { title: 'Annual Cultural Fest - Pragyaa', category: 'Culture', image: galleryTwo, summary: 'A high-energy festival sequence full of music, colour, and student-led performances.', type: 'Festival Reel' },
    { title: 'Inter-College Sports Tournament', category: 'Athletics', image: galleryThree, summary: 'Outdoor action, team spirit, and competitive campus energy across major fixtures.', type: 'Sports Coverage' },
    { title: 'National Level Hackathon Finalists', category: 'Technical', image: galleryFour, summary: 'Student teams, prototypes, and presentation rounds from fast-paced innovation events.', type: 'Innovation Deck' },
    { title: 'Spring Blossom on Campus', category: 'Campus Life', image: galleryFive, summary: 'The quieter visual layer of SGGS with greenery, movement, and community spaces.', type: 'Campus Mood' },
    { title: 'Robotics Workshop in the Innovation Lab', category: 'Technical', image: gallerySix, summary: 'Hands-on sessions and faculty-guided technical practice inside advanced labs.', type: 'Lab Session' },
  ]

  return (
    <section ref={ref} className="gallery-option-three py-20 bg-[linear-gradient(180deg,#f8fafc_0%,#eef4f9_100%)] border-t border-slate-200 relative">
      <div className="container mx-auto px-4 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.26em] text-slate-700 shadow-sm">
              <FaCamera className="text-primary" /> Through The Lens
            </span>
            <h2 className="text-4xl font-black text-slate-950 md:text-5xl">Campus Gallery</h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
              A gallery option built like a visual index, where each campus moment is listed on one side and previewed in detail on the other.
            </p>
          </div>
          <button className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-primary hover:text-primary">
            View Archives <FaArrowRight />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[340px_minmax(0,1fr)]">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="rounded-[1.8rem] border border-white/80 bg-white p-3 shadow-[0_24px_70px_rgba(15,23,42,0.08)]"
          >
            <div className="space-y-3">
              {galleryItems.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`w-full rounded-[1.25rem] border p-4 text-left transition-all duration-300 ${
                    activeIndex === index
                      ? 'border-primary bg-primary/[0.08] shadow-sm'
                      : 'border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-primary">{item.type}</div>
                      <h3 className="mt-2 text-base font-bold text-slate-900">{item.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{item.summary}</p>
                    </div>
                    <span className="rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-slate-500 shadow-sm">
                      {item.category}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75 }}
            className="rounded-[2rem] border border-white/80 bg-white p-4 shadow-[0_28px_80px_rgba(15,23,42,0.10)]"
          >
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
              <div className="relative min-h-[360px] overflow-hidden rounded-[1.6rem] bg-slate-100 lg:min-h-[560px]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeIndex}
                    src={galleryItems[activeIndex].image}
                    alt={galleryItems[activeIndex].title}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.45 }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
                  <div className="text-xs font-bold uppercase tracking-[0.28em] text-secondary">{galleryItems[activeIndex].category}</div>
                  <h3 className="mt-3 text-3xl font-black md:text-4xl">{galleryItems[activeIndex].title}</h3>
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-200 md:text-base">{galleryItems[activeIndex].summary}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-1">
                {galleryItems.map((item, index) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`group overflow-hidden rounded-[1.25rem] border transition-all duration-300 ${
                      activeIndex === index
                        ? 'border-primary shadow-[0_18px_45px_rgba(16,42,92,0.16)]'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="relative h-28">
                      <img src={item.image} alt={item.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent"></div>
                      <div className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-700">
                        {index % 2 === 0 ? <FaCamera className="text-primary" /> : <FaPlay className="text-primary" />}
                        {item.type}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default GalleryOption3
