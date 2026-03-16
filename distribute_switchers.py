import os

file_path = r'a:\learning\Collegedemonew\sggs-website\src\pages\Home.jsx'

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Remove the large control panel block at the top
theme_start = "            {/* Theme Switcher */}"
stats_end = "              {/* Stats Layout Switcher */}"
end_of_control = "      </section>"

start_idx = content.find("      {/* Control Panel for Development/Demonstration */}")
end_idx = content.find(end_of_control, start_idx) + len(end_of_control)

# We will just rewrite the `return (` part entirely for safety, as there's a lot to move.
return_start = content.find("  return (")
content_before_return = content[:return_start]

# 2. Build the new JSX return structure
new_jsx = """  return (
    <div className={`site-page home-theme-${homeTheme} layout-${heroLayout} overflow-x-hidden`}>

      {/* Hero Switcher */}
      <div className="absolute top-24 right-4 z-[60] bg-white/90 backdrop-blur-md p-2 rounded-2xl shadow-lg border border-gray-200">
        <div className="flex gap-2">
          {layoutOptions.map((item) => (
            <button
              key={item.key}
             onClick={() => handleLayoutChange(item.key)}
             className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-colors ${heroLayout === item.key ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
           >
             {item.label}
           </button>
         ))}
       </div>
      </div>

      {/* Hero Section Rendering Based on Selection */}
      {heroLayout === 'option1' && <HeroCarousel />}
      {heroLayout === 'option2' && <HeroOption2 />}
      {heroLayout === 'option3' && <HeroOption3 />}

      {/* Stats Switcher */}
      <div className="bg-gray-50 flex justify-center py-2 border-b border-gray-200">
        <div className="flex gap-2 p-1 bg-white rounded-full border border-gray-200 shadow-sm">
          {statsLayoutOptions.map((item) => (
            <button key={item.key} onClick={() => handleStatsLayoutChange(item.key)} className={`px-4 py-1.5 text-xs font-bold rounded-full transition-colors ${statsLayout === item.key ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {statsLayout === 'option1' && <StatsCounter />}
      {statsLayout === 'option2' && <StatsOption2 />}
      {statsLayout === 'option3' && <StatsOption3 />}

      <AboutSection />

      {/* Programs Switcher */}
      <div className="bg-gray-50 flex justify-center py-2 border-b border-gray-200">
        <div className="flex gap-2 p-1 bg-white rounded-full border border-gray-200 shadow-sm">
          {programsLayoutOptions.map((item) => (
            <button key={item.key} onClick={() => handleProgramsLayoutChange(item.key)} className={`px-4 py-1.5 text-xs font-bold rounded-full transition-colors ${programsLayout === item.key ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {programsLayout === 'option1' && <Programs />}
      {programsLayout === 'option2' && <ProgramsOption2 />}
      {programsLayout === 'option3' && <ProgramsOption3 />}

      {/* Updates Switcher */}
      <div className="bg-white flex justify-center py-2 border-b border-gray-200">
        <div className="flex gap-2 p-1 bg-white rounded-full border border-gray-200 shadow-sm">
          {newsUpdatesLayoutOptions.map((item) => (
            <button key={item.key} onClick={() => handleNewsUpdatesLayoutChange(item.key)} className={`px-4 py-1.5 text-xs font-bold rounded-full transition-colors ${newsUpdatesLayout === item.key ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* News & Updates Rendering */}
      {newsUpdatesLayout === 'option1' && (
        <>
          <div id="announcements" className="site-section-alt site-anchor-offset">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Announcements />
                <ExamNotices />
              </div>
            </div>
          </div>
          <NewsEvents />
        </>
      )}
      {newsUpdatesLayout === 'option2' && <NewsUpdatesOption2 />}
      {newsUpdatesLayout === 'option3' && <NewsUpdatesOption3 />}

      {/* Facilities Switcher */}
      <div className="bg-gray-50 flex justify-center py-2 border-b border-gray-200">
        <div className="flex gap-2 p-1 bg-white rounded-full border border-gray-200 shadow-sm">
          {facilitiesLayoutOptions.map((item) => (
            <button key={item.key} onClick={() => handleFacilitiesLayoutChange(item.key)} className={`px-4 py-1.5 text-xs font-bold rounded-full transition-colors ${facilitiesLayout === item.key ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Facilities Rendering */}
      {facilitiesLayout === 'option1' && <Facilities />}
      {facilitiesLayout === 'option2' && <FacilitiesOption2 />}
      {facilitiesLayout === 'option3' && <FacilitiesOption3 />}

      {/* Alumni Switcher */}
      <div className="bg-white flex justify-center py-2 border-b border-gray-200">
        <div className="flex gap-2 p-1 bg-white rounded-full border border-gray-200 shadow-sm">
          {alumniLayoutOptions.map((item) => (
            <button key={item.key} onClick={() => handleAlumniLayoutChange(item.key)} className={`px-4 py-1.5 text-xs font-bold rounded-full transition-colors ${alumniLayout === item.key ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Alumni Spotlight Rendering */}
      {alumniLayout === 'option1' && <AlumniSpotlight />}
      {alumniLayout === 'option2' && <AlumniOption2 />}
      {alumniLayout === 'option3' && <AlumniOption3 />}

      {/* Gallery Switcher */}
      <div className="bg-gray-50 flex justify-center py-2 border-b border-gray-200">
        <div className="flex gap-2 p-1 bg-white rounded-full border border-gray-200 shadow-sm">
          {galleryLayoutOptions.map((item) => (
            <button key={item.key} onClick={() => handleGalleryLayoutChange(item.key)} className={`px-4 py-1.5 text-xs font-bold rounded-full transition-colors ${galleryLayout === item.key ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Campus Gallery Rendering */}
      {galleryLayout === 'option1' && <GalleryPreview />}
      {galleryLayout === 'option2' && <GalleryOption2 />}
      {galleryLayout === 'option3' && <GalleryOption3 />}

      <div className="fixed bottom-4 left-4 z-50">
           {/* Floating Theme Switcher */}
           <div className="bg-white/90 backdrop-blur-md p-2 rounded-2xl shadow-lg border border-gray-200 flex gap-2">
             <span className="text-xs font-bold text-gray-500 self-center px-2">THEME</span>
             {themeOptions.map((item) => (
               <button
                 key={item.key}
                 onClick={() => handleThemeChange(item.key)}
                 className={`px-3 py-1 text-xs font-bold rounded-xl transition-all border ${homeTheme === item.key ? 'bg-primary text-white border-primary shadow-md' : 'bg-white text-gray-600 border-gray-300'}`}
               >
                 {item.label}
               </button>
             ))}
           </div>
      </div>

    </div>
  )
}

export default Home
"""

final_content = content_before_return + new_jsx

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(final_content)

print("Successfully decoupled layout switchers.")
