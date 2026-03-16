import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useForm } from 'react-hook-form'
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaUser, FaBuilding, FaPaperPlane } from 'react-icons/fa'
import PageHero from '../components/shared/PageHero'
import SectionHeader from '../components/shared/SectionHeader'

const Contact = () => {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm()

  const onSubmit = (data) => {
    console.log('Form submitted:', data)
    alert('Thank you for contacting us! We will get back to you soon.')
    reset()
  }

  const departmentContacts = [
    {
      icon: FaUser,
      department: 'Admissions',
      phone: '02462-269235',
      email: 'admissions@sggs.ac.in',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaBuilding,
      department: 'Examination',
      phone: '02462-269236',
      email: 'exam@sggs.ac.in',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: FaUser,
      department: 'Placement',
      phone: '02462-269237',
      email: 'placement@sggs.ac.in',
      color: 'from-orange-500 to-orange-600',
    },
  ]

  const quickLinks = [
    { name: 'Grievance Portal', path: '#' },
    { name: 'Feedback Form', path: '#' },
    { name: 'Alumni Registration', path: '#' },
  ]

  return (
    <div className="site-page">
      <PageHero
        eyebrow="Contact"
        title="Reach the right team without hunting through the site."
        description="Admissions, examination, and placement channels are surfaced in one place, along with a unified enquiry form and institute contact details."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        stats={[
          { value: '9 AM - 5 PM', label: 'Office Hours' },
          { value: '3 Teams', label: 'Department Contacts' },
          { value: '24x7', label: 'Digital Access' },
        ]}
      />

      {/* Contact Section */}
      <section ref={ref} className="site-section site-anchor-offset" id="enquiry">
        <div className="container mx-auto px-4">
          <SectionHeader
            eyebrow="Enquiry"
            title="Send Us a Message"
            description="Use the form below for admissions help, general information, or departmental guidance."
            align="left"
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="site-card p-8"
            >
              <h2 className="text-3xl font-bold text-primary mb-6">Start Your Conversation</h2>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">
                    Full Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    {...register('name', { required: 'Name is required' })}
                    className={`site-input ${
                      errors.name ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter your full name"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address',
                      },
                    })}
                    className={`site-input ${
                      errors.email ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="your.email@example.com"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-gray-700 font-semibold mb-2">
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    {...register('phone', {
                      required: 'Phone number is required',
                      pattern: {
                        value: /^[0-9]{10}$/,
                        message: 'Invalid phone number (10 digits)',
                      },
                    })}
                    className={`site-input ${
                      errors.phone ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="1234567890"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                  )}
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-gray-700 font-semibold mb-2">
                    Subject *
                  </label>
                  <input
                    id="subject"
                    type="text"
                    {...register('subject', { required: 'Subject is required' })}
                    className={`site-input ${
                      errors.subject ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="How can we help you?"
                  />
                  {errors.subject && (
                    <p className="text-red-500 text-sm mt-1">{errors.subject.message}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    rows="5"
                    {...register('message', { required: 'Message is required' })}
                    className={`site-input resize-none ${
                      errors.message ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Type your message here..."
                  ></textarea>
                  {errors.message && (
                    <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="site-btn site-btn-secondary w-full"
                >
                  <FaPaperPlane />
                  Send Message
                </button>
              </form>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              {/* Main Contact Info */}
              <div id="reach-us" className="site-card-dark text-white p-8 site-anchor-offset">
                <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-white/20 p-3 rounded-lg flex-shrink-0">
                      <FaMapMarkerAlt className="text-2xl" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Address</h3>
                      <p className="text-white/90">
                        Shri Guru Gobind Singhji Institute of<br />
                        Engineering and Technology<br />
                        Vishnupuri, Nanded - 431606<br />
                        Maharashtra, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-white/20 p-3 rounded-lg flex-shrink-0">
                      <FaPhone className="text-2xl" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Phone</h3>
                      <a href="tel:02462269234" className="text-white/90 hover:text-white">
                        02462-269234
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-white/20 p-3 rounded-lg flex-shrink-0">
                      <FaEnvelope className="text-2xl" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <a href="mailto:info@sggs.ac.in" className="text-white/90 hover:text-white">
                        info@sggs.ac.in
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-white/20 p-3 rounded-lg flex-shrink-0">
                      <FaClock className="text-2xl" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Office Hours</h3>
                      <p className="text-white/90">
                        Monday - Friday: 9:00 AM - 5:00 PM<br />
                        Saturday: 9:00 AM - 1:00 PM<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Department Contacts */}
              <div id="departments" className="site-anchor-offset">
                <h3 className="text-2xl font-bold text-primary mb-4">Department Contacts</h3>
                <div className="space-y-4">
                  {departmentContacts.map((dept, index) => (
                    <div
                      key={index}
                      className="site-card-soft p-4 transition-all duration-300 hover:-translate-y-1"
                    >
                      <div className="flex items-center space-x-3 mb-2">
                        <div className={`bg-gradient-to-br ${dept.color} p-2 rounded-lg`}>
                          <dept.icon className="text-white" />
                        </div>
                        <h4 className="font-bold text-gray-800">{dept.department}</h4>
                      </div>
                      <div className="ml-11 space-y-1 text-sm text-gray-600">
                        <p>📞 {dept.phone}</p>
                        <p>✉️ {dept.email}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div id="quick-links" className="site-card-soft p-6 site-anchor-offset">
                <h3 className="text-xl font-bold text-primary mb-4">Quick Links</h3>
                <div className="space-y-2">
                  {quickLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.path}
                      className="flex items-center text-gray-700 hover:text-secondary hover:translate-x-2 transition-all duration-200"
                    >
                      <FaChevronRight className="mr-2" />
                      {link.name}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-gray-100">
        <div className="container mx-auto px-4 py-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-8"
          >
            <h2 className="text-4xl font-bold text-primary mb-4">Find Us On Map</h2>
            <p className="text-gray-600 text-lg">
              Visit our campus at Vishnupuri, Nanded
            </p>
          </motion.div>

          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.2866877285857!2d77.30769931490081!3d19.149971287056896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd1d7d18f3b7bb1%3A0x4f4f4f4f4f4f4f4!2sSGGS%20Institute%20of%20Engineering%20%26%20Technology!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="SGGS Institute Location"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
