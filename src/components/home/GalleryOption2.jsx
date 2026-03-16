import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaImages, FaPlay, FaArrowRight } from 'react-icons/fa'
import SectionHeader from '../shared/SectionHeader'
import galleryOne from '../../../homepage/images/gallery/1743583965.webp'
import galleryTwo from '../../../homepage/images/gallery/1743583975.webp'
import galleryThree from '../../../homepage/images/gallery/1743583988.webp'
import galleryFour from '../../../homepage/images/gallery/1743584016.webp'
import galleryFive from '../../../homepage/images/gallery/1743584025.webp'
import gallerySix from '../../../homepage/images/gallery/1743584041.webp'

const GalleryOption2 = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [activeId, setActiveId] = useState(1)

  const galleryItems = [
    {
      id: 1,
      title: 'Convocation at the Main Auditorium',
      image: galleryOne,
      type: 'image',
      category: 'Academic Milestone',
      description: 'Ceremonial moments, proud graduates, and the institute’s biggest stage captured in a single visual story.',
      accent: 'Flagship Event',
    },
    {
      id: 2,
      title: 'Pragyaa Cultural Festival',
      image: galleryTwo,
      type: 'image',
      category: 'Culture',
      description: 'Lights, performance stages, and student-driven celebrations that transform campus into a festival space.',
      accent: 'Student Life',
    },
    {
      id: 3,
      title: 'Innovation Lab Demonstration',
      image: galleryThree,
      type: 'video',
      category: 'Technical',
      description: 'Prototypes, live demos, and maker culture from robotics, electronics, and multidisciplinary project teams.',
      accent: 'Research Energy',
    },
    {
      id: 4,
      title: 'Athletics and Open Grounds',
      image: galleryFour,
      type: 'image',
      category: 'Athletics',
      description: 'Competitive spirit and active campus life reflected across sports tournaments and everyday training scenes.',
      accent: 'Campus Motion',
    },
    {
      id: 5,
      title: 'Spring Campus Walks',
      image: galleryFive,
      type: 'image',
      category: 'Campus Life',
      description: 'A quieter side of SGGS with landscaped corners, gathering spaces, and day-to-day moments between classes.',
      accent: 'Everyday SGGS',
    },
    {
      id: 6,
      title: 'Robotics Workshop Sessions',
      image: gallerySix,
      type: 'video',
      category: 'Workshop',
      description: 'Hands-on problem solving, teamwork, and faculty-guided sessions inside advanced technical labs.',
      accent: 'Hands-On Learning',
    },
  ]

  const activeItem = galleryItems.find((item) => item.id === activeId) ?? galleryItems[0]

  return (
    <section ref={ref} className="py-20 bg-[linear-gradient(180deg,#f8fafc_0%,#eef4f9_100%)] border-t border-slate-200 relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">

        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <motion.div
             initial={{ opacity: 0, x: -30 }}
             animate={inView ? { opacity: 1, x: 0 } : {}}
             transition={{ duration: 0.6 }}
             className="max-w-2xl"
          >
            <SectionHeader
              eyebrow="Visual Archive"
              title="Campus Gallery"
              description="A curated gallery wall with a featured visual story, supporting moments, and a more editorial campus presentation."
              align="left"
            />
          </motion.div>
          <motion.div
             initial={{ opacity: 0, x: 30 }}
             animate={inView ? { opacity: 1, x: 0 } : {}}
             transition={{ duration: 0.6 }}
          >
            <button className="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 transition-colors hover:border-primary hover:text-primary">
              Explore Full Gallery <FaArrowRight />
            </button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.25fr)_360px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="rounded-[2rem] border border-white/80 bg-white p-4 shadow-[0_28px_80px_rgba(15,23,42,0.10)]"
          >
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
              <div className="relative min-h-[360px] overflow-hidden rounded-[1.6rem] bg-slate-900 lg:min-h-[520px]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeItem.id}
                    src={activeItem.image}
                    alt={activeItem.title}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.45 }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent"></div>

                <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/85 px-4 py-2 text-xs font-bold uppercase tracking-[0.28em] text-slate-800 backdrop-blur-md">
                  {activeItem.type === 'video' ? <FaPlay className="text-[10px]" /> : <FaImages className="text-[11px]" />}
                  {activeItem.accent}
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 lg:p-10 text-white">
                  <div className="text-xs font-bold uppercase tracking-[0.28em] text-secondary">{activeItem.category}</div>
                  <h3 className="mt-3 max-w-3xl text-3xl font-black leading-tight md:text-4xl lg:text-[2.6rem]">{activeItem.title}</h3>
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-200 md:text-base">{activeItem.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-1">
                {galleryItems.slice(0, 3).map((item, index) => (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, x: 24 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.1 + index * 0.08, duration: 0.45 }}
                    onClick={() => setActiveId(item.id)}
                    className={`group relative overflow-hidden rounded-[1.4rem] border text-left transition-all duration-300 ${
                      activeId === item.id
                        ? 'border-primary shadow-[0_20px_45px_rgba(234,106,42,0.16)]'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="relative h-36">
                      <img src={item.image} alt={item.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent"></div>
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-secondary">{item.category}</div>
                        <div className="mt-2 line-clamp-2 text-sm font-semibold text-white">{item.title}</div>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              {galleryItems.slice(3).map((item, index) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 + index * 0.08, duration: 0.45 }}
                  onClick={() => setActiveId(item.id)}
                  className={`group flex items-center gap-4 rounded-[1.3rem] border p-3 text-left transition-all duration-300 ${
                    activeId === item.id
                      ? 'border-primary bg-primary/[0.06]'
                      : 'border-slate-200 bg-slate-50 hover:bg-white'
                  }`}
                >
                  <img src={item.image} alt={item.title} className="h-20 w-24 rounded-xl object-cover" />
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-secondary">{item.accent}</div>
                    <div className="mt-2 line-clamp-2 text-sm font-semibold text-slate-900">{item.title}</div>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="rounded-[2rem] border border-white/80 bg-white p-6 text-slate-900 shadow-[0_24px_60px_rgba(15,23,42,0.08)]"
          >
            <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6">
              <div className="text-xs font-bold uppercase tracking-[0.28em] text-secondary">Curated Themes</div>
              <h3 className="mt-4 text-2xl font-black leading-tight">More than a photo grid</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                This option presents the gallery as a curated campus story, with one featured visual and supporting moments arranged like an editorial board.
              </p>
            </div>

            <div className="mt-5 space-y-3">
              {['Ceremonies and milestones', 'Labs, projects and workshops', 'Sports, culture and open campus life'].map((label) => (
                <div key={label} className="rounded-[1.2rem] border border-slate-200 bg-slate-50 px-4 py-4 text-sm font-medium text-slate-700">
                  {label}
                </div>
              ))}
            </div>

            <div className="mt-5 overflow-hidden rounded-[1.5rem] border border-slate-200">
              <img src={activeItem.image} alt={activeItem.title} className="h-48 w-full object-cover" />
            </div>

            <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-primary">
              Open Full Campus Archive <FaArrowRight />
            </button>
          </motion.aside>
        </div>

      </div>
    </section>
  )
}

export default GalleryOption2
