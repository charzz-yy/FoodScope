import type { SVGProps } from 'react';

export function FoodScopeLeafMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" {...props}>
      <path
        d="M21.5 34.5C13.5 33.8 6.5 27.6 5.4 18.8C4.8 14 5.9 9.7 7.8 6.2C14.8 8.3 20.6 13.7 22.8 21.3C23.9 25.2 23.6 29.8 21.5 34.5Z"
        fill="#6BA032"
      />
      <path
        d="M21.5 34.5C16.2 26.8 12.1 19.6 8.3 9.7"
        stroke="#F6F5EC"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M22.2 34.6C29.4 31.8 34.7 24.4 34.6 15.8C34.5 11.4 33.1 7.6 31.1 4.5C24.5 7.4 19.7 13.4 18.6 21C18 25.3 19.3 30.2 22.2 34.6Z"
        fill="#89BC47"
      />
      <path
        d="M22.2 34.6C25.3 25.8 27.9 18 30.4 8.5"
        stroke="#F6F5EC"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.75"
      />
    </svg>
  );
}

export function HeroSproutLeaves(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 36" fill="none" aria-hidden="true" {...props}>
      <path
        d="M17.5 31C11 26.5 8 19.5 9.5 11.5C16.8 12.6 22.4 17.5 23.5 25C23.8 27.2 22 29.8 17.5 31Z"
        fill="#96CA4E"
      />
      <path
        d="M24 31C23.8 19.5 29.8 9.2 42 4.5C42.5 16.2 36.2 26.6 24 31Z"
        fill="#7EB33C"
      />
      <path
        d="M24 31C28.8 21.8 33.5 15.2 39.2 8.2"
        stroke="#EAF6D3"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

export function SingleLeafAccent({
  color = '#8A5A2B',
  className = '',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 42 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M9 28.5C9.2 17 17.6 7.4 33.5 4.8C34.2 19.2 25.5 28.6 13.5 29.5L6.5 33.5L9 28.5Z"
        fill={color}
      />
      <path
        d="M10.5 27.5C17 20 23.5 13.8 30.8 8.2"
        stroke="#FEF6E6"
        strokeWidth="1.7"
        strokeLinecap="round"
        opacity="0.75"
      />
    </svg>
  );
}

export function HeartOutlineAccent(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 44 40" fill="none" aria-hidden="true" {...props}>
      <path
        d="M22 33.5C14.5 28 7 22.3 7 14.5C7 9.9 10.6 6.5 15 6.5C18.2 6.5 20.6 8.3 22 10.8C23.4 8.3 25.8 6.5 29 6.5C33.4 6.5 37 9.9 37 14.5C37 22.3 29.5 28 22 33.5Z"
        stroke="#52822E"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SproutRaysAccent({
  color = '#4E7D28',
  className = '',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 46 38" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 22L20 28"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M22 10L26 23"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M36 11L31 21"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M41 25L33 27"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FloatingLeafPair(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 110 92" fill="none" aria-hidden="true" {...props}>
      <path
        d="M43 79C26 70 15 52 17 30C34 32 49 46 50 67C50 72 47 76 43 79Z"
        fill="#4D8028"
      />
      <path
        d="M44 76C35 61 29 49 23 36"
        stroke="#EFF5E2"
        strokeWidth="1.9"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M52 79C52 49 69 22 98 11C100 41 83 68 52 79Z"
        fill="#72A936"
      />
      <path
        d="M54 75C66 54 76 38 91 20"
        stroke="#EFF5E2"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.75"
      />
    </svg>
  );
}

export function EarthMissionGlobe(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 280 245" fill="none" aria-hidden="true" {...props}>
      {/* Soft organic aura */}
      <ellipse cx="136" cy="128" rx="112" ry="96" fill="#E6EFD3" />

      {/* Inner white/sage globe circle */}
      <circle cx="140" cy="122" r="82" fill="#F4F8EC" stroke="#5E912E" strokeWidth="3.5" />

      {/* Stylized continents */}
      <path
        d="M90 66C106 54 128 49 147 51C144 63 135 72 126 76C122 86 128 96 121 106C112 114 102 108 98 99C92 92 84 82 90 66Z"
        fill="#5F9430"
      />
      <path
        d="M112 119C128 117 139 128 138 144C135 162 123 176 112 183C105 170 100 153 102 136C103 128 106 121 112 119Z"
        fill="#73A83B"
      />
      <path
        d="M159 68C177 67 195 75 206 90C196 96 184 96 177 104C171 112 162 108 156 100C151 91 151 77 159 68Z"
        fill="#4F8028"
      />
      <path
        d="M161 117C176 114 196 120 208 134C211 150 202 169 187 180C179 167 171 156 164 147C157 139 154 125 161 117Z"
        fill="#669C34"
      />
      <path
        d="M72 102C80 106 84 118 81 128C74 129 66 121 67 112C67 107 69 103 72 102Z"
        fill="#7CB342"
      />

      {/* Curving recycling/sustainability arrow wrapping right side */}
      <path
        d="M118 214C175 224 232 192 246 135C249 123 249 111 247 100"
        stroke="#4D7E27"
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M234 110L246 84L265 104L234 110Z"
        fill="#4D7E27"
      />

      {/* Curving botanical arrow wrapping left side */}
      <path
        d="M165 30C108 20 50 52 36 109C32 126 32 144 37 160"
        stroke="#6EA634"
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
      />

      {/* Sprouting leaves left side */}
      <path
        d="M42 152C20 148 6 130 9 108C29 110 44 125 46 146C46 149 44 151 42 152Z"
        fill="#53882B"
      />
      <path
        d="M43 148C33 134 25 123 15 113"
        stroke="#F3F7EA"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M52 162C58 142 75 130 96 132C91 153 74 166 52 162Z"
        fill="#7EB43E"
      />
      <path
        d="M55 159C66 150 76 143 89 136"
        stroke="#F3F7EA"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.75"
      />
    </svg>
  );
}

export function HandshakeBadgeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" {...props}>
      <path
        d="M7 22L14 14L22 18L19 22C17.8 23.2 18.2 25.3 19.8 26L23 27.4"
        stroke="#1F3E1C"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M41 22L34 14L25.5 18.5L22 22L28 28C29.4 29.4 29.4 31.6 28 33C26.7 34.3 24.5 34.2 23.2 32.8L20 29.6"
        stroke="#1F3E1C"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 22L17.5 32.5C19.5 34.5 22.8 34.5 24.8 32.5"
        fill="#2C5726"
        opacity="0.18"
      />
      <path
        d="M12.5 27.5L17.8 32.8C19.4 34.4 22 34.4 23.6 32.8M27.8 27.8L33 22.6M16.5 15.8L21.5 13.5C23.5 12.6 25.8 13.1 27.3 14.6L31 18.3"
        stroke="#1F3E1C"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M41 22L32.2 30.8C30.8 32.2 28.6 32.2 27.2 30.8"
        stroke="#1F3E1C"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CowSilhouetteIcon({
  color = '#6D3E16',
  className = '',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 64 46" fill="none" aria-hidden="true" className={className}>
      <path
        d="M52 15.5L58.5 16.5C59.8 16.7 60.5 18 60 19.2L58.8 21.8C58.4 22.7 57.3 23.1 56.4 22.7L52.8 21.2L49.5 27.5L47.8 39.5H43.5L42.8 29.8H26.5L24.5 39.5H20L20.5 29.5L14 27.2L13 39.5H8.8L9.6 24.5L7.5 18.2L5.5 23.8H3.2L4.8 16.4C5.4 13.8 7.8 12.2 10.5 12.4L19 13.2H39.5C41.8 13.2 44.2 12.5 46.2 11.4L49.8 9.2L52.2 11.5L50.8 13.8L52 15.5Z"
        fill={color}
      />
    </svg>
  );
}

export function ImpactPlateIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" {...props}>
      <circle cx="24" cy="24" r="11" stroke="#4D7E28" strokeWidth="2.8" fill="#E8F1D9" />
      <circle cx="24" cy="24" r="6.5" stroke="#4D7E28" strokeWidth="2" />
      <path
        d="M8.5 12V20C8.5 22.2 9.8 23.5 11.2 23.5V36M11.2 12V20M6 12V19.5C6 21.6 7 23.2 8.5 23.5"
        stroke="#4D7E28"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M39.5 12C37.5 14.5 37 18.8 37 22.5H39.8V36"
        stroke="#4D7E28"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ImpactInstitutionIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" {...props}>
      <path d="M24 9L8 18.5H40L24 9Z" fill="#4D7E28" />
      <rect x="11.5" y="21" width="4.5" height="13" rx="1" fill="#5D9231" />
      <rect x="21.75" y="21" width="4.5" height="13" rx="1" fill="#5D9231" />
      <rect x="32" y="21" width="4.5" height="13" rx="1" fill="#5D9231" />
      <rect x="8" y="35.5" width="32" height="3.8" rx="1.2" fill="#3C681F" />
    </svg>
  );
}

export function ImpactLeafIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12.5 34C12.2 21 21 10.5 37.5 8.5C38 24.5 28.5 34.8 16.5 35.5L10.5 40L12.5 34Z"
        fill="#66A033"
      />
      <path
        d="M14 33C20.5 24.8 26.8 18.5 34 12.8"
        stroke="#F6F8EE"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
