import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaUserGraduate, FaFlask, FaCalendarAlt, FaBook, FaFileAlt } from 'react-icons/fa';
import PageHero from '../components/shared/PageHero';
import SectionHeader from '../components/shared/SectionHeader';

const Academics = () => {
  const [activeTab, setActiveTab] = useState('ug');
  const [expandedSection, setExpandedSection] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const ugPrograms = [
    { dept: 'Computer Science & Engineering', program: 'B.Tech CSE', intake: 120, duration: '4 years' },
    { dept: 'Computer Science (AI & ML)', program: 'B.Tech CSE(AI&ML)', intake: 60, duration: '4 years' },
    { dept: 'Mechanical Engineering', program: 'B.Tech Mechanical', intake: 120, duration: '4 years' },
    { dept: 'Civil Engineering', program: 'B.Tech Civil', intake: 60, duration: '4 years' },
    { dept: 'Electrical Engineering', program: 'B.Tech Electrical', intake: 60, duration: '4 years' },
    { dept: 'Electronics & Telecommunication', program: 'B.Tech E&TC', intake: 120, duration: '4 years' },
    { dept: 'Information Technology', program: 'B.Tech IT', intake: 60, duration: '4 years' },
    { dept: 'Production Engineering', program: 'B.Tech Production', intake: 60, duration: '4 years' },
    { dept: 'Biotechnology', program: 'B.Tech Biotech', intake: 30, duration: '4 years' }
  ];

  const pgPrograms = [
    { dept: 'Computer Science & Engineering', specialization: 'M.Tech CSE', intake: 18, duration: '2 years' },
    { dept: 'Mechanical Engineering', specialization: 'M.Tech (Design)', intake: 9, duration: '2 years' },
    { dept: 'Mechanical Engineering', specialization: 'M.Tech (Production)', intake: 9, duration: '2 years' },
    { dept: 'Civil Engineering', specialization: 'M.Tech (Structures)', intake: 18, duration: '2 years' },
    { dept: 'Electrical Engineering', specialization: 'M.Tech (Power Systems)', intake: 18, duration: '2 years' },
    { dept: 'Electronics & Telecommunication', specialization: 'M.Tech (VLSI)', intake: 18, duration: '2 years' },
    { dept: 'Electronics & Telecommunication', specialization: 'M.Tech (Communication)', intake: 18, duration: '2 years' },
    { dept: 'Signal & Image Processing', specialization: 'M.Tech (SIP)', intake: 18, duration: '2 years' }
  ];

  const phdAreas = [
    {
      dept: 'Computer Science & Engineering',
      areas: ['Machine Learning & AI', 'Data Science & Big Data', 'Cyber Security', 'Cloud Computing', 'IoT Applications']
    },
    {
      dept: 'Electronics & Telecommunication',
      areas: ['Signal & Image Processing', 'VLSI Design', 'Communication Systems', 'Embedded Systems']
    },
    {
      dept: 'Mechanical Engineering',
      areas: ['Advanced Manufacturing', 'Thermal Engineering', 'Robotics & Automation', 'Materials Science']
    },
    {
      dept: 'Civil Engineering',
      areas: ['Structural Engineering', 'Environmental Engineering', 'Transportation Engineering', 'Geotechnical Engineering']
    },
    {
      dept: 'Electrical Engineering',
      areas: ['Power Systems', 'Renewable Energy', 'Control Systems', 'Power Electronics']
    }
  ];

  return (
    <div className="site-page">
      <PageHero
        eyebrow="Academics"
        title="Programs, curriculum, and progression in one consistent academic framework."
        description="Browse undergraduate, postgraduate, and doctoral pathways with a unified layout that makes programs, eligibility, and policy information easier to compare."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Academics' }]}
        stats={[
          { value: 'UG, PG, Ph.D.', label: 'Study Levels' },
          { value: 'NEP 2020', label: 'Curriculum Model' },
          { value: 'AICTE Approved', label: 'Quality Standard' },
        ]}
      />

      {/* Programs Overview */}
      <section className="site-section">
        <div className="container mx-auto px-4">
          <SectionHeader
            eyebrow="Programs"
            title="Academic Programs"
            description="Switch between learning levels without changing layout, hierarchy, or interaction patterns."
          />
          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button
              onClick={() => setActiveTab('ug')}
              className={`site-btn ${
                activeTab === 'ug'
                  ? 'site-btn-primary'
                  : 'site-btn-ghost'
              }`}
            >
              <FaGraduationCap /> Undergraduate (UG)
            </button>
            <button
              onClick={() => setActiveTab('pg')}
              className={`site-btn ${
                activeTab === 'pg'
                  ? 'site-btn-primary'
                  : 'site-btn-ghost'
              }`}
            >
              <FaUserGraduate /> Postgraduate (PG)
            </button>
            <button
              onClick={() => setActiveTab('phd')}
              className={`site-btn ${
                activeTab === 'phd'
                  ? 'site-btn-primary'
                  : 'site-btn-ghost'
              }`}
            >
              <FaFlask /> Doctoral (Ph.D.)
            </button>
          </div>

          {/* Tab Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {activeTab === 'ug' && (
              <div id="ug" className="site-anchor-offset">
                <h2 className="text-3xl font-bold text-primary-900 mb-4">Undergraduate Programs (B.Tech)</h2>
                <p className="text-gray-600 mb-8 text-lg">
                  Our undergraduate programs are designed to provide strong fundamentals, hands-on experience, and industry exposure. All programs are AICTE approved and follow NEP 2020 guidelines.
                </p>
                <div className="overflow-x-auto site-table">
                  <table className="w-full border-collapse overflow-hidden">
                    <thead className="bg-primary-900 text-white">
                      <tr>
                        <th className="px-6 py-4 text-left">Department</th>
                        <th className="px-6 py-4 text-left">Program</th>
                        <th className="px-6 py-4 text-center">Intake</th>
                        <th className="px-6 py-4 text-center">Duration</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ugPrograms.map((program, index) => (
                        <tr key={index} className="border-b hover:bg-blue-50 transition-colors">
                          <td className="px-6 py-4 text-gray-800">{program.dept}</td>
                          <td className="px-6 py-4 font-semibold text-primary-900">{program.program}</td>
                          <td className="px-6 py-4 text-center">{program.intake}</td>
                          <td className="px-6 py-4 text-center">{program.duration}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="site-card-soft mt-8 p-6">
                  <h3 className="text-xl font-bold text-primary-900 mb-3">Eligibility:</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>10+2 with Physics, Chemistry, Mathematics</li>
                    <li>Valid MHT-CET / JEE Main score</li>
                    <li>Minimum 50% marks in PCM</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'pg' && (
              <div id="pg" className="site-anchor-offset">
                <h2 className="text-3xl font-bold text-primary-900 mb-4">Postgraduate Programs (M.Tech & MBA)</h2>
                <p className="text-gray-600 mb-8 text-lg">
                  Our M.Tech programs offer advanced specializations with focus on research, innovation, and industry applications. MBA program prepares future business leaders.
                </p>
                <h3 className="text-2xl font-bold text-primary-800 mb-4">M.Tech Programs:</h3>
                <div className="overflow-x-auto site-table mb-8">
                  <table className="w-full border-collapse overflow-hidden">
                    <thead className="bg-secondary-600 text-white">
                      <tr>
                        <th className="px-6 py-4 text-left">Department</th>
                        <th className="px-6 py-4 text-left">Specialization</th>
                        <th className="px-6 py-4 text-center">Intake</th>
                        <th className="px-6 py-4 text-center">Duration</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pgPrograms.map((program, index) => (
                        <tr key={index} className="border-b hover:bg-orange-50 transition-colors">
                          <td className="px-6 py-4 text-gray-800">{program.dept}</td>
                          <td className="px-6 py-4 font-semibold text-secondary-700">{program.specialization}</td>
                          <td className="px-6 py-4 text-center">{program.intake}</td>
                          <td className="px-6 py-4 text-center">{program.duration}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="site-card-soft p-6">
                  <h3 className="text-xl font-bold text-secondary-700 mb-3">MBA Program:</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
                    <li>General Management (60 seats)</li>
                    <li>Duration: 2 years</li>
                    <li>Specializations in final year</li>
                  </ul>
                  <h3 className="text-xl font-bold text-secondary-700 mb-3">Eligibility:</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>B.Tech/B.E. in relevant branch (for M.Tech)</li>
                    <li>Graduation in any discipline (for MBA)</li>
                    <li>Valid GATE/MAH-CET score</li>
                    <li>Minimum 50% in qualifying exam</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'phd' && (
              <div id="phd" className="site-anchor-offset">
                <h2 className="text-3xl font-bold text-primary-900 mb-4">Doctoral Programs (Ph.D.)</h2>
                <p className="text-gray-600 mb-8 text-lg">
                  Ph.D. programs are offered in all engineering disciplines with focus on cutting-edge research. Scholars work under expert guidance with access to modern research facilities.
                </p>
                <h3 className="text-2xl font-bold text-primary-800 mb-6">Research Areas:</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {phdAreas.map((area, index) => (
                    <div key={index} className="site-card-soft p-6 hover:-translate-y-1 transition-all">
                      <h4 className="text-xl font-bold text-primary-900 mb-4">{area.dept}</h4>
                      <ul className="space-y-2">
                        {area.areas.map((topic, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-gray-700">
                            <span className="text-secondary-500 mt-1">▸</span>
                            {topic}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="site-card-soft mt-8 p-6">
                  <h3 className="text-xl font-bold text-primary-900 mb-3">Eligibility:</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
                    <li>M.Tech/M.E. (for engineering)</li>
                    <li>Master's degree in relevant field</li>
                    <li>Valid GATE score (preferred)</li>
                    <li>Research proposal and interview</li>
                  </ul>
                  <h3 className="text-xl font-bold text-primary-900 mb-3">Financial Support:</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>IPRSS scholarship available</li>
                    <li>Project assistantships</li>
                    <li>Teaching assistantships</li>
                  </ul>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="site-section-alt">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            <a href="#calendar" className="site-card-soft p-6 transition-all group hover:-translate-y-1">
              <FaCalendarAlt className="text-4xl text-primary-600 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">Academic Calendar</h3>
              <p className="text-gray-600">View semester schedule and important dates</p>
            </a>
            <a href="#syllabus" className="site-card-soft p-6 transition-all group hover:-translate-y-1">
              <FaBook className="text-4xl text-secondary-600 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">Curriculum & Syllabus</h3>
              <p className="text-gray-600">Download course structure and syllabus</p>
            </a>
            <a href="#regulations" className="site-card-soft p-6 transition-all group hover:-translate-y-1">
              <FaFileAlt className="text-4xl text-accent-600 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">Rules & Regulations</h3>
              <p className="text-gray-600">Academic policies and guidelines</p>
            </a>
          </div>
        </div>
      </section>

      {/* NEP 2020 Implementation */}
      <section id="nep" className="site-section site-anchor-offset">
        <div className="container mx-auto px-4">
          <SectionHeader
            eyebrow="Curriculum"
            title="NEP 2020 Implementation"
            description="The institute curriculum aligns around flexibility, breadth, applied learning, and continuous project work."
          />
          <div className="site-card-soft max-w-4xl mx-auto p-8">
            <p className="text-lg text-gray-700 mb-6">
              Our curriculum is aligned with National Education Policy 2020, offering flexibility, interdisciplinary learning, and skill development.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="site-card p-4">
                <h4 className="font-bold text-primary-900 mb-2">✓ Major</h4>
                <p className="text-gray-600">Core engineering discipline</p>
              </div>
              <div className="site-card p-4">
                <h4 className="font-bold text-primary-900 mb-2">✓ Minor</h4>
                <p className="text-gray-600">Inter-disciplinary elective track</p>
              </div>
              <div className="site-card p-4">
                <h4 className="font-bold text-primary-900 mb-2">✓ Skill Courses</h4>
                <p className="text-gray-600">Industry-relevant certifications</p>
              </div>
              <div className="site-card p-4">
                <h4 className="font-bold text-primary-900 mb-2">✓ Open Electives</h4>
                <p className="text-gray-600">Cross-department courses</p>
              </div>
              <div className="site-card p-4">
                <h4 className="font-bold text-primary-900 mb-2">✓ Project Work</h4>
                <p className="text-gray-600">All semesters</p>
              </div>
              <div className="site-card p-4">
                <h4 className="font-bold text-primary-900 mb-2">✓ Internships</h4>
                <p className="text-gray-600">Mandatory summer internships</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Academics;
