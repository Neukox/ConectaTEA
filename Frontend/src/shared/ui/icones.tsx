import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

/** Ícones próprios das telas, sem equivalente direto na Lucide. */
function Svg({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox='0 0 24 24'
      fill='none'
      aria-hidden='true'
      focusable='false'
      {...props}
    >
      {children}
    </svg>
  )
}

const traco = {
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

export function GroupIcon(props: IconProps) {
  return (
    <Svg
      {...props}
      fill='currentColor'
    >
      <circle
        cx='12'
        cy='7.4'
        r='3.4'
      />
      <circle
        cx='4.9'
        cy='9.3'
        r='2.4'
      />
      <circle
        cx='19.1'
        cy='9.3'
        r='2.4'
      />
      <path d='M6.4 18.2c0-3.4 2.4-5.8 5.6-5.8s5.6 2.4 5.6 5.8c0 .8-.5 1.3-1.3 1.3H7.7c-.8 0-1.3-.5-1.3-1.3Z' />
      <path d='M5.2 13c-2.7 0-4.7 1.9-4.7 4.6 0 .7.4 1.1 1.1 1.1H5c-.2-2.2.3-4.1 1.6-5.5A4.6 4.6 0 0 0 5.2 13ZM18.8 13c2.7 0 4.7 1.9 4.7 4.6 0 .7-.4 1.1-1.1 1.1H19c.2-2.2-.3-4.1-1.6-5.5.4-.1.9-.2 1.4-.2Z' />
    </Svg>
  )
}

export function DuoIcon(props: IconProps) {
  return (
    <Svg
      {...props}
      fill='currentColor'
    >
      <circle
        cx='8.3'
        cy='8'
        r='3.7'
      />
      <circle
        cx='17'
        cy='9'
        r='2.9'
      />
      <path d='M1.5 18.5c0-3.3 2.8-5.5 6.8-5.5s6.7 2.2 6.7 5.5c0 .9-.5 1.5-1.4 1.5H2.9c-.9 0-1.4-.6-1.4-1.5Z' />
      <path d='M16.6 20h4.6c.8 0 1.3-.5 1.3-1.3 0-2.8-2.2-4.9-5.4-4.9-.6 0-1.2.1-1.7.2 1 1.2 1.6 2.7 1.6 4.5 0 .6-.1 1.1-.4 1.5Z' />
    </Svg>
  )
}

export function PersonIcon(props: IconProps) {
  return (
    <Svg
      {...props}
      fill='currentColor'
    >
      <circle
        cx='12'
        cy='7.5'
        r='4.5'
      />
      <path d='M4 19c0-3.6 3.2-6 8-6s8 2.4 8 6c0 1.1-.7 1.8-1.8 1.8H5.8C4.7 20.8 4 20.1 4 19Z' />
    </Svg>
  )
}

export function PersonAddIcon(props: IconProps) {
  return (
    <Svg
      {...props}
      fill='currentColor'
    >
      <circle
        cx='9.5'
        cy='8'
        r='4'
      />
      <path d='M2.5 18.8c0-3.3 2.9-5.6 7-5.6s7 2.3 7 5.6c0 .9-.6 1.5-1.5 1.5H4c-.9 0-1.5-.6-1.5-1.5Z' />
      <path
        {...traco}
        fill='none'
        d='M19 6v5M16.5 8.5h5'
      />
    </Svg>
  )
}

export function TargetIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <g
        {...traco}
        strokeWidth={2.2}
      >
        <path d='M14.3 3.6A9 9 0 1 0 20.3 9.5' />
        <path d='M13 8.1a4.6 4.6 0 1 0 2.9 3' />
        <path d='m11.3 12.7 6.2-6.2' />
      </g>
      <path
        fill='currentColor'
        d='m16.9 7.3-.4-2.5a1 1 0 0 1 .3-.9l2.1-2.1c.4-.4 1.1-.2 1.2.4l.3 1.7 1.7.3c.6.1.8.8.4 1.2l-2.1 2.1a1 1 0 0 1-.9.300l-2.6-.5Z'
      />
    </Svg>
  )
}

export function BarsIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <g {...traco}>
        <rect
          x='2.5'
          y='13.5'
          width='4.6'
          height='7'
          rx='1.2'
        />
        <rect
          x='9.7'
          y='9'
          width='4.6'
          height='11.5'
          rx='1.2'
        />
        <rect
          x='16.9'
          y='3.5'
          width='4.6'
          height='17'
          rx='1.2'
        />
      </g>
    </Svg>
  )
}

export function BarsSolidIcon(props: IconProps) {
  return (
    <Svg
      {...props}
      fill='currentColor'
    >
      <rect
        x='2.5'
        y='13'
        width='4'
        height='8'
        rx='1'
      />
      <rect
        x='8'
        y='9'
        width='4'
        height='12'
        rx='1'
      />
      <rect
        x='13.5'
        y='5.5'
        width='4'
        height='15.5'
        rx='1'
      />
      <rect
        x='19'
        y='2.5'
        width='3'
        height='18.5'
        rx='1'
      />
    </Svg>
  )
}

export function CalendarSolidIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        fill='currentColor'
        d='M7.5 1.8c.7 0 1.2.5 1.2 1.2v.7h6.6V3a1.2 1.2 0 0 1 2.4 0v.7h.8a3 3 0 0 1 3 3v12.5a3 3 0 0 1-3 3h-13a3 3 0 0 1-3-3V6.7a3 3 0 0 1 3-3h.8V3c0-.7.5-1.2 1.2-1.2Z'
      />
      <path
        fill='#fff'
        fillOpacity='.95'
        d='M4.9 9.6h14.2v9a1.2 1.2 0 0 1-1.2 1.2H6.1a1.2 1.2 0 0 1-1.2-1.2z'
      />
      <path
        fill='currentColor'
        d='M7.2 12h2.3v2.1H7.2zM10.9 12h2.3v2.1h-2.3zM14.6 12h2.3v2.1h-2.3zM7.2 15.6h2.3v2.1H7.2zM10.9 15.6h2.3v2.1h-2.3z'
      />
    </Svg>
  )
}

export function DocIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        {...traco}
        strokeWidth={2.3}
        d='M13.8 2.8H6.5a2 2 0 0 0-2 2v14.4a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8.5Z'
      />
      <path
        fill='currentColor'
        d='M13.3 2.8v4.7a1.5 1.5 0 0 0 1.5 1.5h4.7Z'
      />
      <path
        {...traco}
        d='M8.5 12.5h5M8.5 16.2h7'
      />
    </Svg>
  )
}

export function HeartIcon(props: IconProps) {
  return (
    <Svg
      {...props}
      fill='currentColor'
    >
      <path d='M12 21.2c-.4 0-.8-.1-1.1-.4C6.3 17 2 13.2 2 8.8 2 5.6 4.4 3.2 7.4 3.2c1.9 0 3.6 1 4.6 2.5 1-1.5 2.7-2.5 4.6-2.5 3 0 5.4 2.4 5.4 5.6 0 4.4-4.3 8.2-8.9 12-.3.3-.7.4-1.1.4Z' />
    </Svg>
  )
}

export function HomeSolidIcon(props: IconProps) {
  return (
    <Svg
      {...props}
      fill='currentColor'
    >
      <path d='M10.7 2.9a2 2 0 0 1 2.6 0l8.3 7.2c.7.600.3 1.8-.7 1.8h-1.2v7.8c0 .9-.7 1.5-1.5 1.5h-3.7v-5.5c0-.6-.4-1-1-1h-3c-.6 0-1 .4-1 1v5.5H5.8c-.9 0-1.5-.7-1.5-1.5v-7.8H3.1c-1 0-1.4-1.2-.7-1.8Z' />
    </Svg>
  )
}

export function ChatSolidIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        fill='currentColor'
        d='M12 3c5.5 0 9.8 3.8 9.8 8.6s-4.3 8.6-9.8 8.6c-1 0-2-.1-2.9-.4-1.5 1-3.7 1.6-5.9 1.5-.6 0-.8-.6-.5-1 .8-1 1.3-2 1.4-3.1a8 8 0 0 1-1.9-5.6C2.2 6.8 6.5 3 12 3Z'
      />
      <g fill='#fff'>
        <circle
          cx='7.9'
          cy='11.6'
          r='1.3'
        />
        <circle
          cx='12'
          cy='11.6'
          r='1.3'
        />
        <circle
          cx='16.1'
          cy='11.6'
          r='1.3'
        />
      </g>
    </Svg>
  )
}

export function ChatsSolidIcon(props: IconProps) {
  return (
    <Svg
      {...props}
      fill='currentColor'
    >
      <path d='M9.2 3C4.9 3 1.5 5.8 1.5 9.3c0 1.8.8 3.3 2.2 4.5-.1.9-.5 1.7-1.2 2.5-.3.3 0 .8.4.8 1.7 0 3.2-.5 4.4-1.4.6.1 1.2.2 1.9.2 4.3 0 7.7-2.9 7.7-6.5S13.5 3 9.2 3Z' />
      <path d='M18.7 9.3c0 4.4-3.8 7.9-8.6 8.4 1.3 1.4 3.3 2.2 5.6 2.2.6 0 1.2-.1 1.8-.2 1.1.8 2.5 1.3 4.1 1.3.4 0 .6-.4.4-.7-.6-.7-1-1.5-1.1-2.3 1.3-1.1 2.1-2.6 2.1-4.3 0-2.2-1.7-4.1-4.3-5Z' />
    </Svg>
  )
}

export function LightbulbIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        fill='#ffc61f'
        d='M12 3.5a6.2 6.2 0 0 0-3.9 11c.7.6 1.1 1.3 1.1 2.1h5.6c0-.8.4-1.5 1.1-2.1A6.2 6.2 0 0 0 12 3.5Z'
      />
      <path
        fill='#fff'
        fillOpacity='.7'
        d='M9 8.6c.4-1.3 1.4-2.2 2.6-2.5.5-.1.700.6.200.8-.9.4-1.6 1.1-1.9 2-.2.5-1.1.3-.9-.3Z'
      />
      <path
        fill='#6b7fd0'
        d='M9.5 17.6h5v1.7c0 1.2-1 2.2-2.5 2.2s-2.5-1-2.5-2.2Z'
      />
      <path
        stroke='#ffb400'
        strokeWidth='1.4'
        strokeLinecap='round'
        d='M12 .9v.7M4.5 3.9l.6.600M19.5 3.9l-.6.600M2 10.2h.8M21.2 10.2h.8'
      />
    </Svg>
  )
}

export function QrIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <g {...traco}>
        <rect
          x='3'
          y='3'
          width='7'
          height='7'
          rx='1.5'
        />
        <rect
          x='14'
          y='3'
          width='7'
          height='7'
          rx='1.5'
        />
        <rect
          x='3'
          y='14'
          width='7'
          height='7'
          rx='1.5'
        />
        <path d='M14 14h3v3M21 14v.01M14 21v-1M18 21h3v-3' />
      </g>
    </Svg>
  )
}

export function PuzzleIcon(props: IconProps) {
  return (
    <Svg
      {...props}
      fill='currentColor'
    >
      <path d='M10 3.2a2.3 2.3 0 0 1 4.3 1.5c0 .5.300.8.800.8h2.5c.8 0 1.4.6 1.4 1.4v2c0 .5.4.9.9.8a2.3 2.3 0 1 1 .3 4.5c-.6 0-1.2.3-1.2.900v3c0 .8-.6 1.4-1.4 1.4h-2.8c-.5 0-.7-.4-.7-.9a2.2 2.2 0 0 0-4.3-.2c0 .6-.3 1.1-.8 1.1H6.4c-.8 0-1.4-.6-1.4-1.4v-2.5c0-.6-.5-.9-1-.8a2.3 2.3 0 1 1 .2-4.5c.5 0 .8-.4.8-.9V6.9c0-.8.6-1.4 1.4-1.4h2.7c.6 0 .9-.5.9-1Z' />
    </Svg>
  )
}

export function InstagramIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <g
        {...traco}
        strokeWidth={2.2}
      >
        <rect
          x='3'
          y='3'
          width='18'
          height='18'
          rx='5'
        />
        <circle
          cx='12'
          cy='12'
          r='4'
        />
      </g>
      <circle
        cx='17'
        cy='7'
        r='1.3'
        fill='currentColor'
      />
    </Svg>
  )
}

export function YoutubeIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect
        x='1.5'
        y='4'
        width='21'
        height='16'
        rx='4.5'
        fill='currentColor'
      />
      <path
        d='m10 8.5 6 3.5-6 3.5Z'
        fill='#fff'
      />
    </Svg>
  )
}

export function LinkedinIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect
        x='2'
        y='2'
        width='20'
        height='20'
        rx='3.5'
        fill='currentColor'
      />
      <path
        fill='#fff'
        d='M5.7 9.5h2.6v8.3H5.7zM7 5.4A1.5 1.5 0 1 1 7 8.4 1.5 1.5 0 0 1 7 5.4ZM10.2 9.5h2.5v1.2c.4-.7 1.3-1.4 2.7-1.4 2.7 0 3.2 1.7 3.2 4v4.5H16v-4c0-1 0-2.2-1.3-2.2s-1.6 1-1.6 2.1v4.1h-2.9Z'
      />
    </Svg>
  )
}

export function ContaNovaIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <g
        {...traco}
        strokeWidth={1.7}
      >
        <circle
          cx='11'
          cy='7.2'
          r='4.4'
        />
        <path d='M12.6 20.5H4.2c-.6 0-1-.4-1-1 0-3.5 2-6.3 5-7.6' />
      </g>
      <circle
        cx='18.2'
        cy='17.5'
        r='5.2'
        fill='#6aa6fb'
      />
      <path
        {...traco}
        strokeWidth={1.4}
        stroke='#fff'
        d='M18.2 14.7v5.6M15.4 17.5H21'
      />
    </Svg>
  )
}

export function FamiliaIcon(props: IconProps) {
  return (
    <Svg
      {...props}
      fill='currentColor'
    >
      <circle
        cx='8.2'
        cy='6'
        r='4'
      />
      <circle
        cx='19'
        cy='10.2'
        r='2.7'
      />
      <path d='M1.2 18.8c0-4.6 2.7-8 7-8s6.8 3.4 6.8 8c0 .9-.5 1.5-1.4 1.5h-11c-.9 0-1.4-.6-1.4-1.5Z' />
      <path d='M16.2 20.3c.2-.5.3-1 .3-1.5 0-1.4-.2-2.6-.6-3.7.8-.8 1.9-1.2 3.1-1.2 2.7 0 4.5 2.1 4.5 4.9 0 .9-.5 1.5-1.3 1.5h-6Z' />
    </Svg>
  )
}
