import { useEffect } from 'react'
import PageHero from '../components/shared/PageHero'
import SectionHeader from '../components/shared/SectionHeader'

const departments = [
  'Computer Science and Engineering',
  'Information Technology',
  'Electronics and Telecommunication Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Production Engineering',
  'Instrumentation Engineering',
]

const Departments = () => {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="site-page">
      <PageHero
        eyebrow="Academics"
        title="Departments"
        description="Explore key engineering departments and areas of study available at SGGS."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Departments' }]}
        stats={[
          { value: '7+', label: 'Core Departments' },
          { value: 'UG/PG', label: 'Programs' },
          { value: 'Research', label: 'Focus Areas' },
        ]}
      />

      <section className="site-section site-anchor-offset">
        <div className="container mx-auto px-4">
          <SectionHeader
            eyebrow="Academic Units"
            title="Department Information"
            description="Primary departments where students learn, build projects, and conduct research."
          />

          <div className="site-card p-6 md:p-8">
            <ul className="grid gap-4 md:grid-cols-2">
              {departments.map((department) => (
                <li key={department} className="rounded-2xl border border-slate-200 bg-white p-4 text-slate-700">
                  {department}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Departments
