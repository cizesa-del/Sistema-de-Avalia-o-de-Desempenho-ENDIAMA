import React from 'react'

interface ENDIAMALogoProps {
  size?: 'sm' | 'md' | 'lg'
  variant?: 'full' | 'icon'
}

export default function ENDIAMALogo({ size = 'md', variant = 'full' }: ENDIAMALogoProps) {
  const sizes = {
    sm: { icon: 32, text: 'text-sm', sub: 'text-xs' },
    md: { icon: 44, text: 'text-xl', sub: 'text-xs' },
    lg: { icon: 64, text: 'text-3xl', sub: 'text-sm' },
  }
  const s = sizes[size]

  return (
    <div className="flex items-center gap-3">
      {/* Diamond icon representing ENDIAMA */}
      <svg
        width={s.icon}
        height={s.icon}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Diamond shape */}
        <polygon
          points="32,4 58,22 32,60 6,22"
          fill="#0B7A4B"
          stroke="#085c38"
          strokeWidth="1.5"
        />
        <polygon
          points="32,4 58,22 32,28"
          fill="#0d9b5e"
        />
        <polygon
          points="6,22 32,28 32,60"
          fill="#085c38"
        />
        <polygon
          points="32,28 58,22 32,60"
          fill="#0B7A4B"
          opacity="0.85"
        />
        {/* Shine effect */}
        <polygon
          points="32,4 45,22 32,28 19,22"
          fill="white"
          opacity="0.15"
        />
        {/* Inner diamond accent */}
        <polygon
          points="32,16 44,24 32,40 20,24"
          fill="none"
          stroke="#C8973A"
          strokeWidth="1"
          opacity="0.7"
        />
      </svg>

      {variant === 'full' && (
        <div className="flex flex-col leading-tight">
          <span className={`font-bold text-white tracking-wider ${s.text}`}>
            ENDIAMA
          </span>
          <span className={`text-green-200 font-medium tracking-wide uppercase ${s.sub}`}>
            Empresa Nacional de Diamantes
          </span>
        </div>
      )}
    </div>
  )
}
