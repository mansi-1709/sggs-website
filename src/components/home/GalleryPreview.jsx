import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaArrowRight, FaImages } from 'react-icons/fa'
import SectionHeader from '../shared/SectionHeader'
import galleryOne from '../../../homepage/images/gallery/1743583965.webp'
import galleryTwo from '../../../homepage/images/gallery/1743583975.webp'
import galleryThree from '../../../homepage/images/gallery/1743583988.webp'
import galleryFour from '../../../homepage/images/gallery/1743584016.webp'
import galleryFive from '../../../homepage/images/gallery/1743584025.webp'
import gallerySix from '../../../homepage/images/gallery/1743584041.webp'

const GalleryPreview = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const galleryItems = [
    {
      id: 1,
      title: 'Campus Life',
      subtitle: 'Student spaces, informal moments, and the everyday rhythm of SGGS.',
      image: galleryOne,
    },
    {
      id: 2,
      title: 'Annual Fest',
      subtitle: 'High-energy performances and crowd-filled evenings during cultural celebrations.',
      image: galleryTwo,
    },
    {
      id: 3,
      title: 'Sports Events',
      subtitle: 'Competitive spirit across grounds, courts, and institute-level tournaments.',
      image: galleryThree,
    },
    {
      id: 4,
      title: 'Tech Symposium',
      subtitle: 'Project showcases, demos, and problem-solving events led by student teams.',
      image: galleryFour,
    },
    {
      id: 5,
      title: 'Cultural Programs',
      subtitle: 'Traditional and contemporary performances presented across campus venues.',
      image: galleryFive,
    },
    {
      id: 6,
      title: 'Convocation',
      subtitle: 'Milestone ceremonies that mark academic achievement and institutional pride.',
      image: gallerySix,
    },
  ]

  const leadItem = galleryItems[0]
  const collageItems = galleryItems.slice(1)

  return (
    <section id="gallery" ref={ref} className="site-anchor-offset py-20 bg-[linear-gradient(180deg,#f8fafc_0%,#eef4f9_100%)]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <SectionHeader
            eyebrow="Gallery"
            title="Campus Gallery"
            description="A collage-style gallery option that feels more like a curated campus moodboard than a simple grid."
            align="left"
          />
          <button className="inline-flex items-center gap-2 self-start rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-primary hover:text-primary">
            View Full Gallery <FaArrowRight />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <motion.article
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white p-4 shadow-[0_28px_80px_rgba(15,23,42,0.10)]"
          >
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
              <div className="relative min-h-[360px] overflow-hidden rounded-[1.6rem] bg-slate-100 lg:min-h-[520px]">
                <img src={leadItem.image} alt={leadItem.title} className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent"></div>
                <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-2 text-xs font-bold uppercase tracking-[0.26em] text-slate-800">
                  <FaImages className="text-primary" /> Lead Story
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
                  <h3 className="text-3xl font-black md:text-4xl">{leadItem.title}</h3>
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-200 md:text-base">{leadItem.subtitle}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
                {collageItems.slice(0, 3).map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.12 + index * 0.08, duration: 0.45 }}
                    className="group relative overflow-hidden rounded-[1.4rem] border border-slate-200 bg-slate-50 shadow-sm"
                  >
                    <div className="relative h-40">
                      <img src={item.image} alt={item.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/10 to-transparent"></div>
                      <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                        <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-secondary">Campus Moment</div>
                        <div className="mt-2 line-clamp-2 text-sm font-semibold">{item.title}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.article>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-1">
            {collageItems.slice(3).map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: 24 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + index * 0.08, duration: 0.45 }}
                className="flex overflow-hidden rounded-[1.6rem] border border-white/70 bg-white shadow-[0_16px_45px_rgba(15,23,42,0.08)]"
              >
                <img src={item.image} alt={item.title} className="h-36 w-32 object-cover md:h-40 md:w-36" />
                <div className="flex flex-1 flex-col justify-center p-5">
                  <div className="text-[11px] font-bold uppercase tracking-[0.24em] text-primary">Campus Story</div>
                  <h4 className="mt-2 text-lg font-bold text-slate-900">{item.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.subtitle}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default GalleryPreview
