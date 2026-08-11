import { Link } from 'react-router-dom'

export function Container({ className = '', children }) {
  return <div className={`mx-auto w-full max-w-[1280px] px-6 lg:px-10 ${className}`}>{children}</div>
}

export function ArrowIcon({ className = 'size-3.5' }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path d="M4 12L12 4M12 4H5.5M12 4v6.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

/** Pastille "Our Services", "Testimonials"… : pilule blanche + point beige. */
export function Badge({ children, tone = 'light', className = '' }) {
  const tones = {
    light: 'bg-white text-ink border-line',
    dark: 'bg-white/10 text-white border-white/15 backdrop-blur',
  }
  return (
    <span
      className={`inline-flex items-center gap-2.5 rounded-pill border px-4 py-2 text-[14px] ${tones[tone]} ${className}`}
    >
      <span className="size-3 rounded-full bg-sand" />
      {children}
    </span>
  )
}

const buttonStyles = {
  dark: 'bg-ink text-white hover:bg-ink/90',
  light: 'bg-white text-ink hover:bg-white/90',
  sand: 'bg-sand text-ink hover:bg-sand/80',
  outline: 'border border-line text-ink hover:bg-cloud',
  ghostDark: 'border border-white/30 text-white hover:bg-white/10',
}

/** Bouton pilule. `circle` ajoute la pastille flèche à gauche, comme le template. */
export function Button({ to, href, variant = 'dark', circle = false, arrow = false, className = '', children }) {
  const inner = (
    <>
      {circle && (
        <span className="grid size-8 place-items-center rounded-full bg-white/90 text-ink">
          <ArrowIcon />
        </span>
      )}
      <span className={circle ? 'pr-1' : ''}>{children}</span>
      {arrow && <ArrowIcon />}
    </>
  )
  const cls = `inline-flex items-center gap-2 rounded-pill text-[14px] transition-colors ${
    circle ? 'py-1.5 pl-1.5 pr-5' : 'px-5 py-3'
  } ${buttonStyles[variant]} ${className}`

  if (to) return <Link to={to} className={cls}>{inner}</Link>
  return (
    <a href={href || '#'} className={cls}>
      {inner}
    </a>
  )
}

/** Lien souligné "Explore Treatment ↗". */
export function TextLink({ to, href, children, className = '' }) {
  const cls = `link-underline inline-flex items-center gap-1.5 text-[14px] ${className}`
  if (to) return <Link to={to} className={cls}>{children} <ArrowIcon /></Link>
  return (
    <a href={href || '#'} className={cls}>
      {children} <ArrowIcon />
    </a>
  )
}

/** Titre du template : mots normaux + accents en serif italique via <em>. */
export function Display({ as: Tag = 'h2', size = 'md', className = '', children }) {
  const sizes = {
    sm: 'text-[32px] sm:text-[40px]',
    md: 'text-[36px] sm:text-[48px]',
    lg: 'text-[44px] sm:text-[56px]',
    xl: 'text-[48px] sm:text-[64px] lg:text-[76px]',
  }
  return <Tag className={`display ${sizes[size]} ${className}`}>{children}</Tag>
}

export function Stars({ className = '' }) {
  return (
    <div className={`flex gap-1.5 ${className}`} aria-label="5 étoiles sur 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" className="size-4 fill-sand" aria-hidden="true">
          <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z" />
        </svg>
      ))}
    </div>
  )
}

export function CheckIcon({ className = 'size-4' }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path d="M3 8.5l3.2 3.2L13 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

export function SectionHead({ badge, title, text, action, className = '' }) {
  return (
    <div className={className}>
      {badge && <Badge>{badge}</Badge>}
      <Display className="mt-6">{title}</Display>
      {text && <p className="mt-4 max-w-md text-[16px] leading-relaxed text-body">{text}</p>}
      {action}
    </div>
  )
}
