import Image from 'next/image'

interface ENDIAMALogoProps {
  /** Controls rendered height. Width is always auto to preserve aspect ratio. */
  size?: 'sm' | 'md' | 'lg'
  /** 'full' shows the complete logo; 'icon' shows only the circular symbol. */
  variant?: 'full' | 'icon'
}

const heightMap = {
  sm: 40,   // Sidebar
  md: 52,   // Default / Header
  lg: 72,   // Login page
}

/**
 * Official ENDIAMA institutional logo.
 * Uses the vector SVG placed in /public/logo-endiama.svg.
 * The logo is white-on-transparent when displayed on the green sidebar background.
 * On white backgrounds (login card) apply the `invert` filter via CSS.
 */
export default function ENDIAMALogo({ size = 'md', variant = 'full' }: ENDIAMALogoProps) {
  const h = heightMap[size]

  if (variant === 'icon') {
    /* Show only the symbol SVG inline so it renders at any size without cropping */
    return (
      <svg
        viewBox="0 0 80 66"
        width={h}
        height={h}
        xmlns="http://www.w3.org/2000/svg"
        aria-label="ENDIAMA"
      >
        <g transform="translate(40, 33)">
          <ellipse cx="0" cy="0" rx="36" ry="30"
            fill="none" stroke="white" strokeWidth="6"
            strokeLinecap="round" strokeLinejoin="round"/>
          <line x1="-36" y1="0" x2="36" y2="0"
            stroke="white" strokeWidth="6" strokeLinecap="round"/>
          <line x1="0" y1="-30" x2="0" y2="30"
            stroke="white" strokeWidth="6" strokeLinecap="round"/>
        </g>
      </svg>
    )
  }

  return (
    <Image
      src="/logo-endiama.svg"
      alt="ENDIAMA – Empresa Nacional de Diamantes de Angola E.P."
      width={Math.round(h * 2)}   /* aspect ratio ~2:1 */
      height={h}
      priority
      style={{ height: h, width: 'auto', filter: 'brightness(0) invert(1)' }}
    />
  )
}
