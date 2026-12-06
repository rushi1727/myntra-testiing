export const Icon = ({ children, size = 20, className = '', strokeWidth = 1.7, ...rest }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
    {...rest}
  >
    {children}
  </svg>
)

export const SearchIcon = (p) => (
  <Icon {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </Icon>
)

export const HeartIcon = ({ filled, ...p }) => (
  <Icon {...p} fill={filled ? 'currentColor' : 'none'}>
    <path d="M20.8 5.6a5.1 5.1 0 0 0-7.2 0L12 7.2l-1.6-1.6a5.1 5.1 0 0 0-7.2 7.2L12 21l8.8-8.2a5.1 5.1 0 0 0 0-7.2Z" />
  </Icon>
)

export const BagIcon = (p) => (
  <Icon {...p}>
    <path d="M6 8h12l1 12H5L6 8Z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
  </Icon>
)

export const UserIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21a8 8 0 0 1 16 0" />
  </Icon>
)

export const StarIcon = ({ filled = true, size = 12, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6" aria-hidden="true" {...p}>
    <path d="m12 3 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.8 6.2 20.9l1.1-6.5L2.6 9.8l6.5-.9L12 3Z" strokeLinejoin="round" />
  </svg>
)

export const ChevronDown = (p) => (
  <Icon size={14} {...p}>
    <path d="m6 9 6 6 6-6" />
  </Icon>
)

export const ChevronRight = (p) => (
  <Icon size={16} {...p}>
    <path d="m9 6 6 6-6 6" />
  </Icon>
)

export const ChevronLeft = (p) => (
  <Icon size={16} {...p}>
    <path d="m15 6-6 6 6 6" />
  </Icon>
)

export const CloseIcon = (p) => (
  <Icon {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Icon>
)

export const PlusIcon = (p) => (
  <Icon {...p}>
    <path d="M12 5v14M5 12h14" />
  </Icon>
)

export const MinusIcon = (p) => (
  <Icon {...p}>
    <path d="M5 12h14" />
  </Icon>
)

export const TrashIcon = (p) => (
  <Icon {...p}>
    <path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13" />
  </Icon>
)

export const FilterIcon = (p) => (
  <Icon {...p}>
    <path d="M4 6h16M7 12h10M10 18h4" />
  </Icon>
)

export const CheckIcon = (p) => (
  <Icon {...p}>
    <path d="m5 13 4 4L19 7" />
  </Icon>
)

export const ArrowRight = (p) => (
  <Icon {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Icon>
)

export const MenuIcon = (p) => (
  <Icon {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Icon>
)

export const EditIcon = (p) => (
  <Icon {...p}>
    <path d="M4 20h4l10-10a2.8 2.8 0 0 0-4-4L4 16v4Z" />
    <path d="m14 6 4 4" />
  </Icon>
)

export const GridIcon = (p) => (
  <Icon {...p}>
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
  </Icon>
)

export const BoxIcon = (p) => (
  <Icon {...p}>
    <path d="M3 8l9-5 9 5v8l-9 5-9-5V8Z" />
    <path d="M3 8l9 5 9-5M12 13v8" />
  </Icon>
)

export const TruckIcon = (p) => (
  <Icon {...p}>
    <path d="M3 16V6h11v10M14 10h4l3 3v3h-7" />
    <circle cx="7" cy="18" r="2" />
    <circle cx="17" cy="18" r="2" />
  </Icon>
)

export const ShieldIcon = (p) => (
  <Icon {...p}>
    <path d="M12 3l7 3v6c0 5-3.5 8-7 9-3.5-1-7-4-7-9V6l7-3Z" />
    <path d="m9 12 2 2 4-4" />
  </Icon>
)

export const RefreshIcon = (p) => (
  <Icon {...p}>
    <path d="M20 11a8 8 0 1 0-2.3 5.7" />
    <path d="M20 5v6h-6" />
  </Icon>
)

export const LogoutIcon = (p) => (
  <Icon {...p}>
    <path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10" />
  </Icon>
)

export const BrandLogo = ({ className = '', style }) => (
  <svg
    viewBox="0 0 48 34"
    className={className}
    style={style}
    role="img"
    aria-label="Myntra"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="myntra-mark" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#f2295f" />
        <stop offset="22%" stopColor="#f52b7c" />
        <stop offset="50%" stopColor="#ff6a25" />
        <stop offset="78%" stopColor="#f52b7c" />
        <stop offset="100%" stopColor="#f2295f" />
      </linearGradient>
    </defs>
    <path
      d="M5.4 28.6V10.2c0-2.3 2.7-3.4 4.2-1.7L24 25.1 38.4 8.5c1.5-1.7 4.2-.6 4.2 1.7v18.4"
      fill="none"
      stroke="url(#myntra-mark)"
      strokeWidth="7.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const SOCIAL_PATHS = {
  facebook:
    'M13.4 21v-8h2.7l.4-3.1h-3.1V7.8c0-.9.25-1.5 1.55-1.5h1.65V3.5c-.3 0-1.3-.1-2.45-.1-2.4 0-4.05 1.45-4.05 4.15V9.9H7.4V13h2.7v8h3.3Z',
  x: 'M17.6 3h3l-6.6 7.55L22 21h-6.1l-4.75-6.2L5.7 21h-3l7.05-8.05L2 3h6.25l4.3 5.7L17.6 3Zm-1.1 16.2h1.65L7.6 4.7H5.85l10.65 14.5Z',
  instagram:
    'M12 7.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2Zm0 1.9a2.7 2.7 0 1 1 0 5.4 2.7 2.7 0 0 1 0-5.4ZM17.2 6a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3Z',
  youtube:
    'M21.4 8.1a2.6 2.6 0 0 0-1.8-1.85C18 5.8 12 5.8 12 5.8s-6 0-7.6.45A2.6 2.6 0 0 0 2.6 8.1 27 27 0 0 0 2.2 12c0 1.35.13 2.7.4 3.9a2.6 2.6 0 0 0 1.8 1.85c1.6.45 7.6.45 7.6.45s6 0 7.6-.45a2.6 2.6 0 0 0 1.8-1.85c.27-1.2.4-2.55.4-3.9s-.13-2.7-.4-3.9ZM10 15.15V8.85L15.4 12 10 15.15Z',
}

export const SocialIcon = ({ name, size = 16, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...rest}>
    {name === 'instagram' && (
      <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    )}
    <path d={SOCIAL_PATHS[name] || ''} />
  </svg>
)

export const PlayStoreIcon = ({ size = 22, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
    <path d="M4.2 2.9a1 1 0 0 0-.4.8v16.6a1 1 0 0 0 .4.8L13.3 12 4.2 2.9Z" fill="#fff" opacity="0.95" />
    <path d="m15.6 14.3-2.3-2.3L4.2 20.8c.3.25.75.3 1.15.1l10.25-6.6Z" fill="#fff" opacity="0.7" />
    <path d="m15.6 9.7 2.7 1.55c.6.35.6 1.15 0 1.5l-2.7 1.55L13.3 12l2.3-2.3Z" fill="#fff" />
    <path d="M4.2 3.2 15.6 9.7 13.3 12 4.6 3.1c.3-.2.75-.2 1.15.1Z" fill="#fff" opacity="0.85" />
    <path d="M15.6 9.7c-.3-.2-.75-.2-1.15 0" fill="none" />
  </svg>
)

export const AppleIcon = ({ size = 22, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...rest}>
    <path d="M16.35 12.55c0-2 1.63-2.95 1.7-3-0.93-1.36-2.38-1.55-2.9-1.57-1.23-.13-2.4.73-3.03.73-.63 0-1.6-.71-2.63-.7-1.35.02-2.6.79-3.3 2-1.4 2.44-.36 6.06 1 8.05.67.97 1.47 2.06 2.52 2.02 1-.04 1.4-.65 2.62-.65 1.22 0 1.57.65 2.63.63 1.08-.02 1.77-1 2.43-1.97.77-1.12 1.09-2.2 1.11-2.26-.02-.01-2.13-.82-2.15-3.28ZM14.32 6.35c.55-.67.93-1.6.83-2.53-.8.03-1.77.53-2.35 1.2-.52.6-.97 1.55-.85 2.46.9.07 1.81-.45 2.37-1.13Z" />
  </svg>
)

export const ImageIcon = (p) => (
  <Icon {...p}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <circle cx="8.5" cy="9.5" r="1.6" />
    <path d="m21 16-5.5-5.5L6 20" />
  </Icon>
)
