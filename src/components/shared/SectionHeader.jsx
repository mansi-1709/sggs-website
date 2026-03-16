const SectionHeader = ({ eyebrow, title, description, align = 'center', theme = 'light' }) => {
  const alignmentClass = align === 'left' ? 'text-left items-start' : 'text-center items-center'
  const titleClass = theme === 'dark' ? 'text-white' : 'text-slate-950'
  const descriptionClass = theme === 'dark' ? 'text-slate-200' : 'text-slate-600'
  const eyebrowClass = theme === 'dark' ? 'site-eyebrow !bg-white/10 !text-white/90' : 'site-eyebrow'

  return (
    <div className={`flex flex-col gap-3 mb-12 ${alignmentClass}`}>
      {eyebrow ? <span className={eyebrowClass}>{eyebrow}</span> : null}
      <h2 className={`text-3xl md:text-5xl font-semibold tracking-tight ${titleClass}`}>{title}</h2>
      {description ? <p className={`max-w-3xl text-base md:text-lg leading-8 ${descriptionClass}`}>{description}</p> : null}
    </div>
  )
}

export default SectionHeader