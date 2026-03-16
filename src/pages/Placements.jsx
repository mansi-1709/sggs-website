import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaChartLine, FaIndustry, FaUsers, FaRupeeSign, FaTrophy, FaCheckCircle } from 'react-icons/fa';
import PageHero from '../components/shared/PageHero';
import SectionHeader from '../components/shared/SectionHeader';

const Placements = () => {
  const [selectedYear, setSelectedYear] = useState('2024-25');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const placementData = {
    '2024-25': { placed: 412, companies: 105, highest: 25.00, average: 6.50 },
    '2023-24': { placed: 380, companies: 98, highest: 22.00, average: 6.20 },
    '2022-23': { placed: 365, companies: 92, highest: 20.00, average: 5.80 },
    '2021-22': { placed: 340, companies: 85, highest: 18.00, average: 5.50 }
  };

  const deptPlacements = [
    { dept: 'Computer Science', placed: 115, percentage: 98, avg: 7.5 },
    { dept: 'Information Technology', placed: 58, percentage: 97, avg: 7.2 },
    { dept: 'Electronics & Telecom', placed: 105, percentage: 95, avg: 6.8 },
    { dept: 'Electrical', placed: 48, percentage: 90, avg: 6.2 },
    { dept: 'Mechanical', placed: 52, percentage: 88, avg: 6.0 },
    { dept: 'Civil', placed: 20, percentage: 85, avg: 5.5 },
    { dept: 'Production', placed: 12, percentage: 82, avg: 5.8 },
    { dept: 'Biotechnology', placed: 2, percentage: 75, avg: 5.0 }
  ];

  const trainingPrograms = [
    {
      title: 'Aptitude & Reasoning',
      topics: ['Quantitative aptitude', 'Logical reasoning', 'Verbal ability', 'Data interpretation'],
      icon: '🧮',
      cardClass: 'bg-blue-50 border-blue-200',
      iconClass: 'text-blue-600'
    },
    {
      title: 'Technical Skills',
      topics: ['Programming (C, C++, Java, Python)', 'Data Structures & Algorithms', 'Database & OS', 'Networks'],
      icon: '💻',
      cardClass: 'bg-green-50 border-green-200',
      iconClass: 'text-green-600'
    },
    {
      title: 'Soft Skills',
      topics: ['Communication skills', 'Presentation skills', 'Professional etiquette', 'Time management'],
      icon: '🎤',
      cardClass: 'bg-purple-50 border-purple-200',
      iconClass: 'text-purple-600'
    },
    {
      title: 'Mock Interviews',
      topics: ['Technical interviews', 'HR interviews', 'Panel interviews', 'Video interviews'],
      icon: '🎭',
      cardClass: 'bg-orange-50 border-orange-200',
      iconClass: 'text-orange-600'
    }
  ];

  const placementProcess = [
    { step: 1, title: 'Pre-Placement Training', desc: 'Ongoing aptitude, technical, and soft skills development' },
    { step: 2, title: 'Registration', desc: 'Student profile creation on placement portal' },
    { step: 3, title: 'Company PPT', desc: 'Pre-placement talk about company and job roles' },
    { step: 4, title: 'Written Test', desc: 'Aptitude, technical, and coding assessments' },
    { step: 5, title: 'Group Discussion', desc: 'Topic-based discussions and case studies' },
    { step: 6, title: 'Technical Interview', desc: 'Core subject questions and project discussion' },
    { step: 7, title: 'HR Interview', desc: 'Personality assessment and cultural fit evaluation' },
    { step: 8, title: 'Final Selection', desc: 'Offer letter and joining formalities' }
  ];

  const topRecruiters = {
    it: ['TCS', 'Infosys', 'Wipro', 'Cognizant', 'Tech Mahindra', 'L&T Infotech', 'Persistent', 'Zensar', 'Cybage', 'Syntel', 'MindTree', 'Mphasis'],
    product: ['Amazon', 'Microsoft', 'Oracle', 'SAP Labs', 'Adobe', 'Accenture', 'Capgemini', 'Deloitte'],
    core: ['L&T', 'Siemens', 'ABB', 'Tata Motors', 'Mahindra', 'Bharat Forge', 'Kirloskar', 'Thermax'],
    govt: ['ONGC', 'BHEL', 'Indian Railways', 'MSEB', 'PWD Maharashtra', 'State Govt Depts']
  };

  const successStories = [
    {
      name: 'Rahul Sharma',
      company: 'Amazon',
      package: '₹24 LPA',
      dept: 'Computer Science 2024',
      quote: 'The rigorous training and mock interviews helped me crack Amazon\'s interview.',
      image: '👨‍💼'
    },
    {
      name: 'Priya Deshmukh',
      company: 'Microsoft (via TCS)',
      package: '₹22 LPA',
      dept: 'Information Technology 2024',
      quote: 'SGGS prepared me well for the corporate world. Grateful for the opportunities.',
      image: '👩‍💼'
    },
    {
      name: 'Amit Patil',
      company: 'L&T',
      package: '₹12 LPA',
      dept: 'Mechanical 2024',
      quote: 'Core companies regularly visit our campus. The technical training was excellent.',
      image: '👨‍🔧'
    }
  ];

  const recruiterBenefits = [
    { icon: '🎯', title: 'Quality Talent Pool', desc: '2,800+ students across engineering disciplines' },
    { icon: '🏆', title: 'Industry-Ready Graduates', desc: 'Comprehensive training and hands-on projects' },
    { icon: '📈', title: 'Proven Track Record', desc: '95% placement rate, alumni in top companies' },
    { icon: '🔬', title: 'Research Culture', desc: 'Innovative projects, publications, patents' },
    { icon: '🤝', title: 'Support Services', desc: 'Dedicated placement team, logistics support' },
    { icon: '🏢', title: 'Modern Infrastructure', desc: 'Auditorium, labs for tests, Wi-Fi campus' }
  ];

  return (
    <div className="site-page">
      <PageHero
        eyebrow="Placements"
        title="Outcomes, recruiters, and readiness programs presented with one consistent structure."
        description="Placement statistics, recruiter categories, preparation tracks, and student success stories now follow the same design rhythm as the rest of the website."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Placements' }]}
        stats={[
          { value: '95%', label: 'Placement Rate' },
          { value: '₹25 LPA', label: 'Highest Package' },
          { value: '100+', label: 'Recruiters' },
        ]}
      />

      {/* Stats Dashboard */}
      <section id="highlights" className="site-section-alt site-anchor-offset">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <SectionHeader
              eyebrow="Highlights"
              title="Placement Highlights 2024-25"
              description="A high-level view of outcome metrics before diving into year-wise and department-wise detail."
            />
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="site-card p-8 text-center transition-all hover:-translate-y-1"
            >
              <FaUsers className="text-5xl text-primary-600 mx-auto mb-4" />
              <div className="text-5xl font-bold text-primary-900 mb-2">400+</div>
              <div className="text-gray-600 font-semibold">Students Placed</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="site-card p-8 text-center transition-all hover:-translate-y-1"
            >
              <FaChartLine className="text-5xl text-success mx-auto mb-4" />
              <div className="text-5xl font-bold text-success mb-2">95%</div>
              <div className="text-gray-600 font-semibold">Placement Rate</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="site-card p-8 text-center transition-all hover:-translate-y-1"
            >
              <FaRupeeSign className="text-5xl text-secondary-600 mx-auto mb-4" />
              <div className="text-5xl font-bold text-secondary-600 mb-2">₹25</div>
              <div className="text-gray-600 font-semibold">Highest Package (LPA)</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="site-card p-8 text-center transition-all hover:-translate-y-1"
            >
              <FaBriefcase className="text-5xl text-accent-600 mx-auto mb-4" />
              <div className="text-5xl font-bold text-accent-600 mb-2">₹6.5</div>
              <div className="text-gray-600 font-semibold">Average Package (LPA)</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="site-card p-8 text-center transition-all hover:-translate-y-1"
            >
              <FaIndustry className="text-5xl text-purple-600 mx-auto mb-4" />
              <div className="text-5xl font-bold text-purple-900 mb-2">100+</div>
              <div className="text-gray-600 font-semibold">Recruiting Companies</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="site-card p-8 text-center transition-all hover:-translate-y-1"
            >
              <FaTrophy className="text-5xl text-yellow-600 mx-auto mb-4" />
              <div className="text-5xl font-bold text-yellow-700 mb-2">500+</div>
              <div className="text-gray-600 font-semibold">Job Offers</div>
            </motion.div>
          </div>

          <div className="site-card mt-12 max-w-4xl mx-auto p-8">
            <p className="text-lg text-gray-700 leading-relaxed">
              The Training & Placement Cell at SGGS Institute is committed to bridging the gap between academia and industry. 
              With dedicated efforts from faculty coordinators and student volunteers, we ensure maximum placement opportunities 
              for our students. Our comprehensive training programs, industry interactions, and strong corporate relationships 
              have helped us maintain an excellent placement record year after year.
            </p>
          </div>
        </div>
      </section>

      {/* Year-wise Statistics */}
      <section id="yearwise" className="site-section site-anchor-offset">
        <div className="container mx-auto px-4">
          <SectionHeader
            eyebrow="Performance"
            title="Year-wise Placement Data"
            description="A simple trend view for students, parents, and recruiters evaluating consistency over time."
          />
          <div className="overflow-x-auto site-table">
            <table className="w-full border-collapse overflow-hidden">
              <thead className="bg-primary-900 text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Academic Year</th>
                  <th className="px-6 py-4 text-center">Students Placed</th>
                  <th className="px-6 py-4 text-center">Companies</th>
                  <th className="px-6 py-4 text-center">Highest Package</th>
                  <th className="px-6 py-4 text-center">Average Package</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(placementData).map(([year, data], index) => (
                  <motion.tr
                    key={year}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="border-b hover:bg-blue-50 transition-colors"
                  >
                    <td className="px-6 py-4 font-semibold text-gray-800">{year}</td>
                    <td className="px-6 py-4 text-center text-primary-900 font-bold">{data.placed}</td>
                    <td className="px-6 py-4 text-center">{data.companies}</td>
                    <td className="px-6 py-4 text-center text-secondary-600 font-bold">₹{data.highest} LPA</td>
                    <td className="px-6 py-4 text-center text-accent-600 font-bold">₹{data.average} LPA</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Department-wise Placements */}
      <section className="site-section-alt">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-primary-900 mb-12">Department-wise Placements 2024-25</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {deptPlacements.map((dept, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="site-card p-6 transition-all hover:-translate-y-1"
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold text-gray-800">{dept.dept}</h3>
                  <span className="text-3xl font-bold text-primary-900">{dept.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                  <div
                    className="bg-gradient-to-r from-primary-600 to-secondary-600 h-3 rounded-full transition-all duration-1000"
                    style={{ width: `${dept.percentage}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>{dept.placed} students placed</span>
                  <span>Avg: ₹{dept.avg} LPA</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Recruiters */}
      <section id="recruiters" className="site-section site-anchor-offset">
        <div className="container mx-auto px-4">
          <SectionHeader
            eyebrow="Recruiters"
            title="Our Top Recruiters"
            description="Recruiter categories now sit inside the same card language used throughout the site."
          />
          
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-primary-800 mb-4 flex items-center gap-2">
                <FaIndustry className="text-primary-600" /> IT & Software Companies
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {topRecruiters.it.map((company, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.03 }}
                    className="site-card-soft p-4 text-center font-semibold text-gray-800 hover:scale-105 transition-all"
                  >
                    {company}
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-secondary-700 mb-4 flex items-center gap-2">
                <FaBriefcase className="text-secondary-600" /> Product & Consulting
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
                {topRecruiters.product.map((company, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="site-card-soft p-4 text-center font-semibold text-gray-800 hover:scale-105 transition-all"
                  >
                    {company}
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-accent-700 mb-4 flex items-center gap-2">
                <FaIndustry className="text-accent-600" /> Core & Manufacturing
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
                {topRecruiters.core.map((company, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="site-card-soft p-4 text-center font-semibold text-gray-800 hover:scale-105 transition-all"
                  >
                    {company}
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-green-700 mb-4 flex items-center gap-2">
                <FaTrophy className="text-green-600" /> Government & PSUs
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
                {topRecruiters.govt.map((company, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="site-card-soft p-4 text-center font-semibold text-gray-800 hover:scale-105 transition-all"
                  >
                    {company}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Placement Process */}
      <section className="site-section-alt">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-primary-900 mb-12">Placement Process</h2>
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {placementProcess.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="site-card p-6 transition-all hover:-translate-y-1"
                >
                  <div className="w-12 h-12 bg-primary-900 text-white rounded-full flex items-center justify-center text-xl font-bold mb-4">
                    {step.step}
                  </div>
                  <h4 className="text-lg font-bold text-gray-800 mb-2">{step.title}</h4>
                  <p className="text-gray-600 text-sm">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Training Programs */}
      <section id="training" className="site-section site-anchor-offset">
        <div className="container mx-auto px-4">
          <SectionHeader
            eyebrow="Readiness"
            title="Training Programs"
            description="The readiness stack covers aptitude, technical depth, soft skills, and interview practice."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trainingPrograms.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`${program.cardClass} border-2 p-6 rounded-[1.5rem] hover:scale-105 transition-all`}
              >
                <div className="text-6xl mb-4 text-center">{program.icon}</div>
                <h4 className="text-xl font-bold text-gray-800 mb-4 text-center">{program.title}</h4>
                <ul className="space-y-2">
                  {program.topics.map((topic, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <FaCheckCircle className={`${program.iconClass} mt-1 flex-shrink-0`} />
                      {topic}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="site-section-alt">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-primary-900 mb-12">Success Stories</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {successStories.map((story, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="site-card p-6 transition-all hover:-translate-y-1"
              >
                <div className="text-6xl mb-4 text-center">{story.image}</div>
                <h4 className="text-xl font-bold text-gray-800 mb-2 text-center">{story.name}</h4>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="bg-secondary-100 text-secondary-700 px-3 py-1 rounded-full text-sm font-semibold">
                    {story.company}
                  </span>
                  <span className="bg-success text-white px-3 py-1 rounded-full text-sm font-bold">
                    {story.package}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-4 text-center">{story.dept}</p>
                <p className="text-gray-700 italic text-center">"{story.quote}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* For Recruiters */}
      <section className="site-section bg-primary-900 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">For Recruiters</h2>
          <p className="text-center text-white/90 mb-12 text-xl">Partner with us for quality talent acquisition</p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {recruiterBenefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="rounded-[1.5rem] border border-white/20 bg-white/10 p-6 backdrop-blur-sm hover:bg-white/20 transition-all"
              >
                <div className="mb-4 text-5xl">{benefit.icon}</div>
                <h4 className="text-xl font-bold mb-2">{benefit.title}</h4>
                <p className="text-white/90">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Contact Training & Placement Office</h3>
            <div className="flex flex-wrap justify-center gap-8 mb-8">
              <div>
                <p className="text-white/70 mb-2">Email</p>
                <p className="text-xl font-bold">tpo@sggs.ac.in</p>
              </div>
              <div>
                <p className="text-white/70 mb-2">Phone</p>
                <p className="text-xl font-bold">02462-269234 (Ext. 108)</p>
              </div>
            </div>
            <a
              href="/contact"
              className="site-btn site-btn-secondary"
            >
              Schedule Campus Drive
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Placements;
