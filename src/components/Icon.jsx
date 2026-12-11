// Small inline SVGs keep icons consistent without another dependency.
const paths = {
  home: ['m3 10 9-7 9 7', 'M5 9v11h5v-6h4v6h5V9'],
  user: ['M20 21v-2a7 7 0 0 0-14 0v2', 'M17 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0'],
  briefcase: ['M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2', 'M3 7h18v13H3z', 'M3 12a23 23 0 0 0 18 0', 'M12 11v3'],
  folder: ['M3 20h18V7h-9l-2-3H3z'],
  code: ['m8 6-6 6 6 6', 'm16 6 6 6-6 6', 'm14 3-4 18'],
  mail: ['M3 5h18v14H3z', 'm3 6 9 7 9-7'],
  server: ['M3 3h18v7H3z', 'M3 14h18v7H3z', 'M7 6.5h.01', 'M7 17.5h.01', 'M12 6.5h5', 'M12 17.5h5'],
  cloud: ['M6 18a4 4 0 0 1-.5-7.97A7 7 0 0 1 19 8a5 5 0 0 1 0 10Z'],
  workflow: ['M3 3h6v6H3z', 'M15 15h6v6h-6z', 'M6 9v6a3 3 0 0 0 3 3h6', 'M15 3h6v6h-6z', 'M9 6h6'],
  database: ['M20 6c0 2.2-16 2.2-16 0s16-2.2 16 0Z', 'M4 6v12c0 3 16 3 16 0V6', 'M4 12c0 3 16 3 16 0'],
  terminal: ['M3 4h18v16H3z', 'm7 9 3 3-3 3', 'M13 15h4'],
  file: ['M14 2H5v20h14V7z', 'M14 2v5h5', 'M8 12h8', 'M8 16h6'],
  sun: ['M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0', 'M12 2v2', 'M12 20v2', 'M2 12h2', 'M20 12h2', 'm4.93 4.93 1.42 1.42', 'm17.65 17.65 1.42 1.42', 'm4.93 19.07 1.42-1.42', 'm17.65 6.35 1.42-1.42'],
  moon: ['M20.9 13a9 9 0 0 1-9.9-9.9A9 9 0 1 0 20.9 13Z'],
  menu: ['M4 6h16', 'M4 12h16', 'M4 18h16'],
  close: ['m6 6 12 12', 'M6 18 18 6'],
  pin: ['M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0', 'M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0'],
  book: ['M12 5v16', 'M3 3c4-1 7 0 9 2 2-2 5-3 9-2v16c-4-1-7 0-9 2-2-2-5-3-9-2z'],
  check: ['m5 12 4 4L19 6'],
  copy: ['M9 9h12v12H9z', 'M15 5V3H3v12h2'],
  github: ['M9 19c-4.3 1.3-4.3-2.2-6-2.7', 'M15 22v-3.4a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6a4.7 4.7 0 0 0-1.3-3.3 4.4 4.4 0 0 0-.1-3.3s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6.2 0C6.3 3.4 5.3 3.7 5.3 3.7A4.4 4.4 0 0 0 5.2 7a4.7 4.7 0 0 0-1.3 3.3c0 4.7 2.8 5.7 5.5 6a3 3 0 0 0-.8 2.3V22'],
  linkedin: ['M4 9h4v12H4z', 'M6 3h.01', 'M12 21V9h4v2c1-3 6-3 6 2v8', 'M16 21v-7'],
};

export default function Icon({ name, size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>
      {(paths[name] || paths.code).map((path, index) => <path d={path} key={index} />)}
    </svg>
  );
}
