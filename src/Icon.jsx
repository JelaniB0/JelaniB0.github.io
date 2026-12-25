import React from 'react'
const icons = {
  check: 'M4 12.5 9 17.5 20 6.5',
  swatches: 'M4 4h6v13a3 3 0 1 1-6 0V4Zm6 4 5-5 4 4-9 9m6-4h5v7H9M7 16v1',
  tiles: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  rows: 'M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12',
  expand: 'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
  film: 'M3 3h18v18H3zM7 3v18m10-18v18M3 8h4m10 0h4M3 16h4m10 0h4M3 12h18',
  flip: 'M20 9a8.5 8.5 0 1 0 .2 5M20 3v6h-6',
  list: 'M3 5h18M3 12h11M3 19h8M18 12v8l5-4z',
  speaker: 'M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8M19 5q7 7 0 14',
  muted: 'M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m0-6-6 6',
  repeat: 'M18 2l3 3-3 3M21 5H7Q3 5 3 9v2M6 22l-3-3 3-3M3 19h14q4 0 4-4v-2',
  folder: 'M2 7V5q0-1 1-1h6l2.5 3H21q1 0 1 1v11q0 1-1 1H3q-1 0-1-1ZM9 13.5h6M12 10.5v6.0',
  sound: 'M3 11v3m4-7v10m5-14v18m5-14v10m4-6v3',
  arrow: 'M5 19 19 5M5 5h14v14',
  down: 'M12 3v18m-7-7 7 7 7-7',
  download: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  pin: 'M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0ZM14.4 10a2.4 2.4 0 1 1-4.8 0 2.4 2.4 0 1 1 4.8 0',
  mesh: 'M2 8 12 3 22 8 12 13ZM2 12l10 5 10-5M2 16l10 5 10-5',
  mountain: 'M1 19 10 4l5 8 3-5 5 12ZM7 9l3 2 2-3',
  menu: 'M2 8h20M2 16h20',
  close: 'M4 4l16 16M4 20 20 4',
  plus: 'M4 12h16M12 4v16',
  file: 'M5 2h9l5 5v15H5ZM14 2v6h5M9 12h6M9 16h5',
  copy: 'M9 9h12v12H9zM15 5V3H3v12h2',
  mail: 'M2 5h20v14H2ZM2 6l10 8L22 6',
  left: 'M20 12H4m7-7-7 7 7 7',
  right: 'M4 12h16m-7-7 7 7-7 7',
}
export default function Icon({ name, size = 18 }) {
  const attrs = { width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': true }
  if (name === 'prev' || name === 'next')
    return (
      <svg {...attrs} fill="currentColor">
        <path
          transform={name === 'prev' ? 'translate(24 0) scale(-1 1)' : undefined}
          d="M4 5.2a.8.8 0 0 1 1.2-.7l11.1 6.8a.8.8 0 0 1 0 1.4L5.2 19.5a.8.8 0 0 1-1.2-.7ZM18 5h2.5v14H18z"
        />
      </svg>
    )
  if (name === 'play' || name === 'pause')
    return (
      <svg {...attrs} fill="currentColor">
        <path
          d={
            name === 'play'
              ? 'M6 3.8a1 1 0 0 1 1.5-.87l14 8.2a1 1 0 0 1 0 1.74l-14 8.2A1 1 0 0 1 6 20.2z'
              : 'M5 3.5h5v17H5zm9 0h5v17h-5z'
          }
        />
      </svg>
    )
  if (name === 'github')
    return (
      <svg {...attrs} fill="currentColor">
        <path d="M12 .6a11.7 11.7 0 0 0-3.7 22.8c.6.1.8-.25.8-.56v-2.2c-3.3.72-4-1.4-4-1.4-.53-1.38-1.3-1.74-1.3-1.74-1.07-.74.08-.72.08-.72 1.19.08 1.81 1.22 1.81 1.22 1.06 1.8 2.77 1.28 3.45.97.1-.76.42-1.28.76-1.57-2.63-.3-5.39-1.32-5.39-5.8 0-1.28.46-2.33 1.22-3.16-.12-.3-.53-1.5.12-3.12 0 0 1-.31 3.24 1.2a11.25 11.25 0 0 1 5.9 0c2.25-1.51 3.24-1.2 3.24-1.2.65 1.62.24 2.82.12 3.12a4.54 4.54 0 0 1 1.22 3.16c0 4.5-2.78 5.49-5.42 5.79.43.37.81 1.09.81 2.2v3.25c0 .31.21.67.82.56A11.7 11.7 0 0 0 12 .6Z" />
      </svg>
    )
  if (name === 'linkedin')
    return (
      <svg {...attrs} fill="currentColor">
        <path d="M20.5 1h-17A2.5 2.5 0 0 0 1 3.5v17A2.5 2.5 0 0 0 3.5 23h17a2.5 2.5 0 0 0 2.5-2.5v-17A2.5 2.5 0 0 0 20.5 1ZM8 20H4.7V9.4H8ZM6.35 8a1.93 1.93 0 1 1 0-3.86 1.93 1.93 0 0 1 0 3.86ZM20 20h-3.3v-5.15c0-1.23-.02-2.81-1.72-2.81-1.72 0-1.98 1.34-1.98 2.72V20H9.7V9.4h3.17v1.45h.04a3.5 3.5 0 0 1 3.14-1.72c3.36 0 3.95 2.2 3.95 5.08Z" />
      </svg>
    )
  return (
    <svg
      {...attrs}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={icons[name]} />
    </svg>
  )
}
