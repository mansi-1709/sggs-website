import { useEffect } from 'react'
import PageHero from '../components/shared/PageHero'
import SectionHeader from '../components/shared/SectionHeader'

const staffHighlights = [
  {
    title: 'Teaching Faculty',
    description: 'Experienced professors and assistant professors guiding UG, PG, and research programs.',
  },
  {
    title: 'Technical Staff',
    description: 'Laboratory instructors and technical assistants supporting practical sessions and projects.',
  },
  {
    title: 'Administrative Team',
    description: 'Office and support staff managing student services, records, examinations, and coordination.',
  },
]

const Staff = () => {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="site-page">
      <PageHero
        eyebrow="People"
        title="Staff"
        description="Meet the teams that support academics, research, and student services at SGGS."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Staff' }]}
        stats={[
          { value: 'Academic', label: 'Faculty' },
          { value: 'Technical', label: 'Lab Support' },
          { value: 'Admin', label: 'Operations' },
        ]}
      />

      <section className="site-section site-anchor-offset">
        <div className="container mx-auto px-4">
          <SectionHeader
            eyebrow="Overview"
            title="Staff Information"
            description="A simple summary of major staff groups across the institute."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {staffHighlights.map((item) => (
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

export default Staff
