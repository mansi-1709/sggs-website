import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { fontScaleMap, useSiteUiStore } from '../store/useSiteUiStore'

const fontSizes = [
  { key: 'small', label: 'A-' },
  { key: 'normal', label: 'A' },
  { key: 'large', label: 'A+' },
]

const languages = [
  { key: 'eng', label: 'ENG' },
  { key: 'mr', label: 'मराठी' },
  { key: 'hi', label: 'हिन्दी' },
]

const quickLinks = [
  { label: 'Staff', to: '/staff' },
  { label: 'Departments', to: '/departments' },
  { label: 'Alumins', to: '/alumins' },
]

const TopBar = () => {
  const { fontScale, language, setFontScale, setLanguage } = useSiteUiStore()

  useEffect(() => {
    document.documentElement.style.fontSize = fontScaleMap[fontScale]
  }, [fontScale])

  return (
    <div className="border-b border-slate-200 bg-white text-slate-900">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between gap-3 py-2 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            {quickLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-full border border-slate-300 bg-slate-100 px-3 py-1 font-semibold text-slate-700 transition-colors hover:text-slate-950"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-1 rounded-full border border-slate-300 bg-slate-100 p-1">
            {fontSizes.map((size) => (
              <button
                key={size.key}
                type="button"
                onClick={() => setFontScale(size.key)}
                className={`rounded-full px-3 py-1 font-semibold transition-colors ${
                  fontScale === size.key ? 'bg-slate-900 text-white' : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                {size.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 rounded-full border border-slate-300 bg-slate-100 p-1">
            {languages.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setLanguage(item.key)}
                className={`rounded-full px-3 py-1 font-semibold transition-colors ${
                  language === item.key ? 'bg-[#102a5c] text-white' : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TopBar
