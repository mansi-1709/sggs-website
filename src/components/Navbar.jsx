import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  FaBars,
  FaChevronDown,
  FaEnvelope,
  FaGraduationCap,
  FaLightbulb,
  FaSearch,
  FaTimes,
  FaUniversity,
  FaUserGraduate,
  FaUsers,
} from 'react-icons/fa'
import TopBar from './TopBar'
import { useSiteChromeQuery } from '../hooks/useSiteChromeQuery'
import { useSiteUiStore } from '../store/useSiteUiStore'
import removeBgLogo from '../../homepage/images/logos/main_header-removebg-preview.png'

const navIcons = {
  about: FaUniversity,
  academics: FaGraduationCap,
  admissions: FaUserGraduate,
  campus: FaLightbulb,
  placements: FaUsers,
  contact: FaEnvelope,
}

const Navbar = () => {
  const location = useLocation()
  const { data } = useSiteChromeQuery()
  const {
    isMobileMenuOpen,
    activeDropdown,
    searchValue,
    setSearchValue,
    toggleMobileMenu,
    setActiveDropdown,
    closeNavigation,
    setMobileMenuOpen,
  } = useSiteUiStore()

  useEffect(() => {
    closeNavigation()
  }, [closeNavigation, location.pathname])

  const filteredSearches = useMemo(() => {
    const searchPool = data.quickSearches ?? []
    const query = searchValue.trim().toLowerCase()

    if (!query) {
      return searchPool
    }

    return searchPool.filter((item) => item.toLowerCase().includes(query))
  }, [data.quickSearches, searchValue])

  const isActivePath = (path) => {
    if (!path) {
      return false
    }

    const [pathname] = path.split('#')

    if (pathname === '/') {
      return location.pathname === '/' && ['#announcements', '#facilities', '#news-events', '#gallery'].includes(location.hash)
    }

    return location.pathname === pathname
  }

  return (
    <header className="relative w-full z-50 flex flex-col">
      <div className="sticky top-0 z-50 w-full">
        <TopBar />

        <div className="border-b border-slate-200/70 bg-[#f6f2eb]/95 backdrop-blur-xl shadow-[0_4px_20px_rgba(8,17,31,0.06)]">
          <div className="container mx-auto px-4 py-3.5">
          <div className="flex items-center justify-between gap-3">
            <Link to="/" className="flex min-w-0 shrink items-center py-1">
              <img
                src={removeBgLogo}
                alt="SGGSIET Logo"
                className="h-16 w-auto object-contain md:h-20 lg:h-24"
              />
            </Link>

            <div className="hidden min-w-[280px] max-w-[420px] flex-1 items-center gap-2 md:flex">
              <div className="relative flex-1">
                <FaSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  className="site-input !rounded-full !py-2.5 !pl-10 !pr-4"
                  value={searchValue}
                  onChange={(event) => setSearchValue(event.target.value)}
                  placeholder="Search campus..."
                />
              </div>
              <Link to="/contact#enquiry" className="site-btn site-btn-primary !px-5 !py-2.5">
                Go
              </Link>
            </div>

            <button
              type="button"
              onClick={toggleMobileMenu}
              className="site-btn site-btn-ghost !px-4 lg:hidden"
              aria-label="Toggle navigation"
            >
              {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>

            <div className="mt-2 hidden flex-wrap gap-2 md:flex lg:hidden">
              {filteredSearches.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSearchValue(item)}
                  className="site-chip"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* This section will intentionally NOT be sticky, so it scrolls away */}
      <div className="border-b border-white/15 bg-[linear-gradient(135deg,#0a234b_0%,#123a78_55%,#1b4d90_100%)] relative z-40">
        <div className="container mx-auto px-4">
          <div className="hidden items-center justify-between gap-4 py-1 lg:flex">
            {data.navigationMenu.map((item, index) => {
              const Icon = navIcons[item.key] ?? FaUniversity
              const isOpen = activeDropdown === item.key
              const isActive = isActivePath(item.path)
              const isRightAlignedDropdown = index >= data.navigationMenu.length - 2
              const dropdownContainerClass = isRightAlignedDropdown
                ? 'absolute right-0 top-full z-50 w-[720px] pt-4'
                : 'absolute left-1/2 top-full z-50 w-[720px] -translate-x-1/2 pt-4'

              return (
                <div
                  key={item.key}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(item.key)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    to={item.path}
                    className={`flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition-all ${
                      isOpen || isActive
                        ? 'bg-white text-slate-950 shadow-[0_18px_38px_rgba(8,17,31,0.18)]'
                        : 'text-white hover:bg-white/12 hover:text-white'
                    }`}
                  >
                    <Icon className="text-sm" />
                    <span>{item.name}</span>
                    <FaChevronDown className={`text-[10px] text-current transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </Link>

                  <AnimatePresence>
                    {isOpen && item.dropdown ? (
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        className={dropdownContainerClass}
                      >
                        <div className="site-card grid grid-cols-[240px,1fr] gap-6 p-6 bg-white border-t-4 border-[#0a234b]">
                          <div className="rounded-[1.35rem] bg-[linear-gradient(135deg,#0a234b_0%,#123a78_55%,#1b4d90_100%)] p-6 text-white border border-white/10 shadow-lg relative overflow-hidden">
                            {/* Abstract graphical element for texture */}
                            <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full bg-white/5 blur-2xl pointer-events-none"></div>
                            <span className="site-eyebrow !bg-white/10 !text-white/90 uppercase tracking-widest">{item.accent}</span>
                            <h3 className="mt-4 text-2xl font-bold font-poppins relative z-10">{item.name}</h3>
                            <p className="mt-3 text-sm leading-relaxed text-blue-100 relative z-10">{item.description}</p>
                            <Link to={item.path} className="site-btn bg-white text-[#0a234b] hover:bg-blue-50 hover:shadow-md transition-all duration-300 mt-6 w-full justify-center font-bold tracking-wide relative z-10">
                              Explore {item.name}
                            </Link>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            {item.dropdown.map((subItem) => (
                              <Link
                                key={subItem.path}
                                to={subItem.path}
                                className="rounded-[1.25rem] p-4 transition-all duration-200 hover:-translate-y-1 bg-[#f0f6fc] border border-[#e1e9f4] hover:bg-[#e1eaf5] hover:shadow-sm"
                                onClick={() => setActiveDropdown(null)}
                              >
                                <div className="text-sm font-bold text-[#0a234b]">{subItem.name}</div>
                                <p className="mt-2 text-sm leading-6 text-slate-600 font-medium">{subItem.description}</p>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>

          <AnimatePresence>
            {isMobileMenuOpen ? (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden lg:hidden"
              >
                <div className="space-y-3 py-4">
                  <div className="site-card-soft p-4">
                    <input
                      type="text"
                      value={searchValue}
                      onChange={(event) => setSearchValue(event.target.value)}
                      className="site-input"
                      placeholder="Search the site"
                    />
                  </div>

                  {data.navigationMenu.map((item) => {
                    const Icon = navIcons[item.key] ?? FaUniversity
                    const isOpen = activeDropdown === item.key

                    return (
                      <div key={item.key} className="site-card-soft p-2">
                        <button
                          type="button"
                          onClick={() => setActiveDropdown(isOpen ? null : item.key)}
                          className="flex w-full items-center justify-between rounded-[1rem] px-4 py-4 text-left"
                        >
                          <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1b4d90] text-white shadow-sm">
                              <Icon />
                            </span>
                            <div>
                              <div className="font-semibold text-slate-950">{item.name}</div>
                              <div className="text-xs text-slate-500">{item.accent}</div>
                            </div>
                          </div>
                          <FaChevronDown className={`text-xs text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                        </button>

                        <AnimatePresence>
                          {isOpen ? (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="space-y-2 px-4 pb-4">
                                <Link
                                  to={item.path}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="site-btn site-btn-primary w-full justify-center"
                                >
                                  Overview
                                </Link>
                                {item.dropdown.map((subItem) => (
                                  <Link
                                    key={subItem.path}
                                    to={subItem.path}
                                    onClick={() => {
                                      setMobileMenuOpen(false)
                                      setActiveDropdown(null)
                                    }}
                                    className="block rounded-[1rem] border border-slate-200 bg-white px-4 py-3"
                                  >
                                    <div className="font-semibold text-slate-900">{subItem.name}</div>
                                    <div className="mt-1 text-sm text-slate-600">{subItem.description}</div>
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </div>
                    )
                  })}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>

    </header>
  )
}

export default Navbar
