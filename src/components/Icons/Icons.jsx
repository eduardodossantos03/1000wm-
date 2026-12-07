
const icons = {
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="m18 6-12 12M6 6l12 12" />,
  zap: <path d="m13 2-3 9h7L9 22l3-9H5l8-11Z" />,
  cable: <><path d="M8 2v6m8-6v6M6 8h12v5a6 6 0 0 1-12 0V8Zm6 11v3m-4 0h8" /></>,
  light: <><path d="M9 18h6m-5 4h4m-6-8a7 7 0 1 1 8 0c-1 1-1 2-1 4h-4c0-2 0-3-1-4Z" /><path d="M12 2v2M4.9 4.9l1.4 1.4m11.4-1.4-1.4 1.4" /></>,
  shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
  cpu: <><rect x="5" y="5" width="14" height="14" rx="2" /><path d="M9 9h6v6H9zM9 1v4m6-4v4M9 19v4m6-4v4M1 9h4m-4 6h4m14-6h4m-4 6h4" /></>,
  wrench: <><path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L2 19l3 3 6.3-6.3a5 5 0 0 0 6.4-6.4L14 13l-3-3 3.7-3.7Z" /></>,
  arrow: <path d="M5 12h14m-7-7 7 7-7 7" />,
  phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.7L8.2 11a16 16 0 0 0 4.8 4.8l1.6-1.8a2 2 0 0 1 1.7-.6l3 .5a2 2 0 0 1 1.7 2Z" />,
  mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 7L2 7" /></>,
  map: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2" /></>,
  clock: <><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>,
  chevron: <path d="m9 18 6-6-6-6" />,
  plug: (
  <>
    <path d="M12 22v-5" />
    <path d="M9 8V2" />
    <path d="M15 8V2" />
    <path d="M6 8h12v4a6 6 0 0 1-12 0V8Z" />
  </>
),

"panels-top-left": (
  <>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M3 9h18M9 21V9" />
  </>
),

connector: (
  <>
    <path d="M8 7V3m8 4V3" />
    <path d="M6 7h12v5a6 6 0 0 1-12 0V7Z" />
    <path d="M12 18v3m-3 0h6" />
  </>
),

reflector: (
  <>
    <path d="M8 3h8l3 11H5L8 3Z" />
    <path d="M8 14v3h8v-3" />
    <path d="M12 17v4" />
    <path d="M9 21h6" />
    <path d="m3 5-2-2m20 2 2-2M12 1v2" />
  </>
),

};

export default function Icons({
  name,
  size = 22,
  strokeWidth = 2,
  className = ""
}) {
  return (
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
    >
      {icons[name] || null}
    </svg>
  );
}

