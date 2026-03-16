import { useEffect, useRef } from 'react'
import { FaBullhorn } from 'react-icons/fa'

const AnnouncementBar = () => {
  const marqueeRef = useRef(null)

  const announcements = [
    "Vigilance Awareness Week - 27th October to 2nd November, 2025",
    "79th Independence Day Celebration - 15th August 2025",
    "Admissions Open for Academic Year 2026-27 | Apply Now",
    "NAAC Accredited Institute GRADE A++, CGPA 3.51 (2020-2025)",
    "Placement Drive 2025 - 400+ Students Placed | Average Package ₹6.5 LPA",
    "PRAGYA 2026 Technical Fest - 15th to 17th March 2026"
  ]

  return (
    <div className="bg-primary-700 text-white py-1.5 overflow-hidden relative">
      <div className="flex items-center">
        {/* Announcement Icon */}
        <div className="flex-shrink-0 px-4 flex items-center space-x-2 bg-primary-800">
          <FaBullhorn className="text-sm animate-pulse" />
          <span className="text-xs font-semibold tracking-wide">ANNOUNCEMENTS</span>
        </div>

        {/* Running Marquee */}
        <div className="flex-1 overflow-hidden">
          <div 
            ref={marqueeRef}
            className="animate-marquee whitespace-nowrap inline-block"
          >
            {announcements.map((announcement, index) => (
              <span key={index} className="inline-block">
                <span className="mx-8 text-sm font-inter">
                  {announcement}
                </span>
                <span className="text-accent mx-4">|</span>
              </span>
            ))}
            {/* Duplicate for seamless loop */}
            {announcements.map((announcement, index) => (
              <span key={`dup-${index}`} className="inline-block">
                <span className="mx-8 text-sm font-inter">
                  {announcement}
                </span>
                <span className="text-accent mx-4">|</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AnnouncementBar
