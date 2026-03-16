import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaFileAlt, FaCalendarAlt, FaRupeeSign, FaGraduationCap, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import PageHero from '../components/shared/PageHero';
import SectionHeader from '../components/shared/SectionHeader';

const Admissions = () => {
  const [expandedFaq, setExpandedFaq] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const ugSteps = [
    { step: 1, title: 'Appear for Entrance Exam', desc: 'Take MHT-CET or JEE Main and secure minimum qualifying marks' },
    { step: 2, title: 'CAP Registration', desc: 'Register on DTE Maharashtra portal, fill preferences, upload documents' },
    { step: 3, title: 'Merit List & Allotment', desc: 'Check merit list, verify allotment result, accept seat allotment' },
    { step: 4, title: 'Document Verification', desc: 'Visit institute on scheduled date with original documents' },
    { step: 5, title: 'Confirmation', desc: 'Pay admission fee, receive student ID, attend orientation' }
  ];

  const pgSteps = [
    { step: 1, title: 'Entrance Exam', desc: 'GATE (for M.Tech) or MAH-MBA CET (for MBA)' },
    { step: 2, title: 'Apply through CAP', desc: 'Register on DTE portal, fill preferences, upload documents' },
    { step: 3, title: 'Seat Allotment', desc: 'Check allotment result, accept seat, report to institute' },
    { step: 4, title: 'Admission', desc: 'Document verification, fee payment, admission confirmation' }
  ];

  const phdSteps = [
    { step: 1, title: 'Check Notification', desc: 'Visit institute website, check eligibility, note important dates' },
    { step: 2, title: 'Apply Online', desc: 'Fill application form, upload documents, submit research proposal' },
    { step: 3, title: 'Test & Interview', desc: 'Appear for entrance test (if applicable), attend interview' },
    { step: 4, title: 'Merit List', desc: 'Check selection list, complete formalities' },
    { step: 5, title: 'Begin Research', desc: 'Supervisor allotment, course registration, commence research' }
  ];

  const documents = [
    { icon: '📄', title: '10th & 12th Certificates', desc: 'Marksheets and passing certificates' },
    { icon: '🎓', title: 'Degree Certificate', desc: 'For PG/Ph.D. admissions' },
    { icon: '📊', title: 'Entrance Exam Scorecard', desc: 'CET/JEE/GATE/CMAT score' },
    { icon: '📋', title: 'Caste Certificate', desc: 'If claiming reservation' },
    { icon: '🆔', title: 'Aadhar Card', desc: 'Identity proof (original + copies)' },
    { icon: '📸', title: 'Passport Photos', desc: '10 recent passport size photos' },
    { icon: '🏛️', title: 'Domicile Certificate', desc: 'Maharashtra domicile proof' },
    { icon: '💰', title: 'Income Certificate', desc: 'For scholarship applications' }
  ];

  const faqs = [
    {
      q: 'What is the admission process for B.Tech?',
      a: 'Admissions are through MHT-CET/JEE Main and Centralized Admission Process (CAP) conducted by DTE Maharashtra. Candidates must register on DTE portal and participate in online counseling.'
    },
    {
      q: 'Is hostel accommodation mandatory?',
      a: 'No, hostel is optional. However, priority is given to outstation students. Hostel seats are limited and allotted on first-come-first-served basis.'
    },
    {
      q: 'Can I change my branch after first year?',
      a: 'Yes, branch change is possible based on first year performance. Top 10% students in each branch are eligible. Final decision is subject to seat availability and institute norms.'
    },
    {
      q: 'What is the attendance requirement?',
      a: 'Minimum 75% attendance is mandatory in theory and practical courses. Shortage in attendance may lead to detention from examinations.'
    },
    {
      q: 'Are lateral entry admissions available?',
      a: 'Yes, direct second year (DSY) admissions are available for diploma holders through CAP process. Intake is limited to 10% of sanctioned intake.'
    },
    {
      q: 'What is the refund policy?',
      a: 'Refund of fees is as per university/DTE norms. Caution deposit is fully refundable at the time of leaving the institute. Tuition fee refund depends on withdrawal date.'
    }
  ];

  const scholarships = [
    {
      title: 'EBC Scholarship',
      desc: 'For students with family income < ₹1 lakh',
      amount: '100% tuition fees',
      color: 'bg-blue-100 border-blue-300'
    },
    {
      title: 'Post-Matric Scholarship',
      desc: 'For SC/ST/OBC/NT students',
      amount: 'Tuition + Maintenance',
      color: 'bg-green-100 border-green-300'
    },
    {
      title: 'PM-Vidyalaxmi Scheme',
      desc: 'Education loan up to ₹10 lakhs',
      amount: 'Government backed',
      color: 'bg-orange-100 border-orange-300'
    },
    {
      title: 'Merit Scholarships',
      desc: 'Top 3 students in each department',
      amount: '₹10,000 - ₹25,000',
      color: 'bg-purple-100 border-purple-300'
    }
  ];

  return (
    <div className="site-page">
      <PageHero
        eyebrow="Admissions"
        title="Application steps, fees, documents, and support in one predictable flow."
        description="The admissions experience now uses the same design language as the rest of the site, making it easier to move from process to fees to scholarships without context switching."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Admissions' }]}
        stats={[
          { value: 'UG, PG, Ph.D.', label: 'Entry Routes' },
          { value: '2026-27', label: 'Current Cycle' },
          { value: 'Multiple Aid Schemes', label: 'Support' },
        ]}
      />

      {/* Admission Process */}
      <section id="process" className="site-section site-anchor-offset">
        <div className="container mx-auto px-4">
          <SectionHeader
            eyebrow="How To Apply"
            title="Admission Process"
            description="The process is organized by entry route so applicants can follow one clean progression from eligibility to confirmation."
          />
          
          {/* UG Process */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-primary-800 mb-8 flex items-center gap-3">
              <FaGraduationCap className="text-primary-600" />
              For Undergraduate (B.Tech) Admissions
            </h3>
            <div className="space-y-6">
              {ugSteps.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-6 items-start"
                >
                  <div className="flex-shrink-0 w-16 h-16 bg-primary-900 text-white rounded-full flex items-center justify-center text-2xl font-bold shadow-lg">
                    {step.step}
                  </div>
                  <div className="site-card-soft flex-1 p-6">
                    <h4 className="text-xl font-bold text-gray-800 mb-2">{step.title}</h4>
                    <p className="text-gray-600">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* PG Process */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-secondary-700 mb-8 flex items-center gap-3">
              <FaGraduationCap className="text-secondary-600" />
              For Postgraduate (M.Tech/MBA) Admissions
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {pgSteps.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="site-card-soft p-6 transition-all hover:-translate-y-1"
                >
                  <div className="w-12 h-12 bg-secondary-600 text-white rounded-full flex items-center justify-center text-xl font-bold mb-4">
                    {step.step}
                  </div>
                  <h4 className="text-lg font-bold text-gray-800 mb-2">{step.title}</h4>
                  <p className="text-gray-600 text-sm">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* PhD Process */}
          <div>
            <h3 className="text-3xl font-bold text-accent-700 mb-8 flex items-center gap-3">
              <FaGraduationCap className="text-accent-600" />
              For Doctoral (Ph.D.) Admissions
            </h3>
            <div className="grid md:grid-cols-5 gap-4">
              {phdSteps.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="site-card-soft p-4 text-center"
                >
                  <div className="w-10 h-10 bg-accent-600 text-white rounded-full flex items-center justify-center text-lg font-bold mb-3 mx-auto">
                    {step.step}
                  </div>
                  <h4 className="text-sm font-bold text-gray-800 mb-2">{step.title}</h4>
                  <p className="text-gray-600 text-xs">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Important Dates */}
      <section id="dates" className="site-section-alt site-anchor-offset">
        <div className="container mx-auto px-4">
          <SectionHeader
            eyebrow="Timeline"
            title="Important Dates 2026-27"
            description="Keep the current cycle milestones visible without forcing users to jump between pages or PDFs."
          />
          <div className="max-w-4xl mx-auto">
            <div className="site-card overflow-hidden">
              <div className="grid md:grid-cols-2 gap-8 p-8">
                <div>
                  <h3 className="text-2xl font-bold text-primary-800 mb-6 flex items-center gap-2">
                    <FaCalendarAlt /> UG Admissions
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-blue-50 rounded">
                      <span className="text-gray-700">MHT-CET Exam</span>
                      <span className="font-bold text-primary-900">May 1, 2026</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-blue-50 rounded">
                      <span className="text-gray-700">CAP Registration</span>
                      <span className="font-bold text-primary-900">Jun 15, 2026</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-blue-50 rounded">
                      <span className="text-gray-700">First Merit List</span>
                      <span className="font-bold text-primary-900">Jul 1, 2026</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-blue-50 rounded">
                      <span className="text-gray-700">Classes Begin</span>
                      <span className="font-bold text-primary-900">Aug 1, 2026</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-secondary-700 mb-6 flex items-center gap-2">
                    <FaCalendarAlt /> PG & Ph.D.
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-orange-50 rounded">
                      <span className="text-gray-700">Application Opens</span>
                      <span className="font-bold text-secondary-700">Jun 1, 2026</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-orange-50 rounded">
                      <span className="text-gray-700">Entrance Test</span>
                      <span className="font-bold text-secondary-700">Jul 15, 2026</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-orange-50 rounded">
                      <span className="font-bold text-secondary-700">Merit List</span>
                      <span className="text-gray-700">Aug 5, 2026</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-orange-50 rounded">
                      <span className="text-gray-700">Registration</span>
                      <span className="font-bold text-secondary-700">Aug 15, 2026</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-100 p-4 text-center">
                <p className="text-sm text-gray-600"><strong>Note:</strong> Dates are tentative and subject to DTE/University notifications</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section id="fees" className="site-section site-anchor-offset">
        <div className="container mx-auto px-4">
          <SectionHeader
            eyebrow="Fees"
            title="Fee Structure"
            description="Annual fee blocks use the same card system as the rest of the site, making comparison easier."
          />
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="site-card-soft p-6">
              <h3 className="text-2xl font-bold text-primary-900 mb-4">B.Tech (Annual)</h3>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-700">Tuition Fee</span>
                  <span className="font-semibold">₹75,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Other Fees</span>
                  <span className="font-semibold">₹15,000</span>
                </div>
                <div className="border-t-2 border-primary-300 pt-3 flex justify-between">
                  <span className="font-bold text-lg">Total</span>
                  <span className="font-bold text-2xl text-primary-900">₹90,000</span>
                </div>
              </div>
              <p className="text-sm text-gray-600"><strong>One-time:</strong> Admission ₹5,000 + Caution Deposit ₹5,000</p>
            </div>

            <div className="site-card-soft p-6">
              <h3 className="text-2xl font-bold text-secondary-700 mb-4">M.Tech (Annual)</h3>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-700">Tuition Fee</span>
                  <span className="font-semibold">₹85,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Other Fees</span>
                  <span className="font-semibold">₹10,000</span>
                </div>
                <div className="border-t-2 border-secondary-300 pt-3 flex justify-between">
                  <span className="font-bold text-lg">Total</span>
                  <span className="font-bold text-2xl text-secondary-700">₹95,000</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 invisible">Placeholder</p>
            </div>

            <div className="site-card-soft p-6">
              <h3 className="text-2xl font-bold text-purple-900 mb-4">Hostel (Optional)</h3>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-700">Room Rent</span>
                  <span className="font-semibold">₹20,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Mess Charges</span>
                  <span className="font-semibold">₹35,000</span>
                </div>
                <div className="border-t-2 border-purple-300 pt-3 flex justify-between">
                  <span className="font-bold text-lg">Total</span>
                  <span className="font-bold text-2xl text-purple-900">₹60,000</span>
                </div>
              </div>
              <p className="text-sm text-gray-600"><strong>Note:</strong> Boys & Girls separate hostels</p>
            </div>
          </div>
        </div>
      </section>

      {/* Scholarships */}
      <section id="scholarships" className="site-section-alt site-anchor-offset">
        <div className="container mx-auto px-4">
          <SectionHeader
            eyebrow="Support"
            title="Scholarships & Financial Aid"
            description="Support schemes are presented with one visual format instead of scattered highlight boxes."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {scholarships.map((scholarship, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`${scholarship.color} border-2 p-6 rounded-[1.5rem] hover:scale-105 transition-all`}
              >
                <h4 className="text-xl font-bold text-gray-800 mb-3">{scholarship.title}</h4>
                <p className="text-gray-600 text-sm mb-4">{scholarship.desc}</p>
                <p className="font-bold text-primary-900">{scholarship.amount}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="site-section">
        <div className="container mx-auto px-4">
          <SectionHeader
            eyebrow="Documents"
            title="Required Documents"
            description="A single checklist view for the key documents applicants typically need during admission."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {documents.map((doc, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="site-card-soft p-6 text-center transition-all hover:-translate-y-1"
              >
                <div className="text-5xl mb-4">{doc.icon}</div>
                <h4 className="text-lg font-bold text-gray-800 mb-2">{doc.title}</h4>
                <p className="text-sm text-gray-600">{doc.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="site-section-alt">
        <div className="container mx-auto px-4">
          <SectionHeader
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            description="Common applicant questions now match the same card, spacing, and interaction patterns used across the site."
          />
          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="site-card overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="flex w-full items-center justify-between p-6 text-left transition-colors hover:bg-blue-50"
                >
                  <span className="font-semibold text-gray-800 pr-4">{faq.q}</span>
                  {expandedFaq === index ? <FaChevronUp className="text-primary-600" /> : <FaChevronDown className="text-primary-600" />}
                </button>
                {expandedFaq === index && (
                  <div className="px-6 pb-6 text-gray-600 bg-blue-50">
                    {faq.a}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Admission Office */}
      <section className="site-section bg-primary-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Need Help with Admissions?</h2>
          <p className="text-xl text-white/90 mb-8">Our admission team is here to guide you</p>
          <div className="flex flex-wrap justify-center gap-8 mb-8">
            <div>
              <p className="text-white/70 mb-2">Phone</p>
              <p className="text-2xl font-bold">02462-269234</p>
            </div>
            <div>
              <p className="text-white/70 mb-2">Email</p>
              <p className="text-2xl font-bold">admissions@sggs.ac.in</p>
            </div>
            <div>
              <p className="text-white/70 mb-2">Timings</p>
              <p className="text-2xl font-bold">Mon-Fri: 10 AM - 5 PM</p>
            </div>
          </div>
          <a
            href="/contact"
            className="site-btn site-btn-secondary"
          >
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
};

export default Admissions;
