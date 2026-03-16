import { useEffect } from 'react'
import PageHero from '../components/shared/PageHero'
import SectionHeader from '../components/shared/SectionHeader'

const alumniFeatures = [
  {
    title: 'Alumni Network',
    description: 'Connect with graduates across industries, domains, and global locations.',
  },
  {
    title: 'Mentorship',
    description: 'Alumni support current students through career guidance and professional mentoring.',
  },
  {
    title: 'Campus Engagement',
    description: 'Regular alumni talks, visits, placement interactions, and institute collaborations.',
  },
]

const Alumins = () => {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="site-page">
      <PageHero
        eyebrow="Community"
        title="Alumins"
        description="Learn how SGGS alumni contribute to student growth, networking, and institute development."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Alumins' }]}
        stats={[
          { value: 'Global', label: 'Reach' },
          { value: 'Mentor-led', label: 'Guidance' },
          { value: 'Industry', label: 'Connect' },
        ]}
      />

      <section className="site-section site-anchor-offset">
        <div className="container mx-auto px-4">
          <SectionHeader
            eyebrow="Alumni"
            title="Alumins Information"
            description="Highlights of alumni participation and engagement with SGGS."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {alumniFeatures.map((item) => (
              <article key={item.title} className="site-card-soft p-6">
                <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-3 text-slate-600 leading-7">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Alumins
