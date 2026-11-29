// The label's public profiles, shown as simple text links with small icons.
// The icons are simplified line drawings in the text colour.
const LINKS = [
  {
    label: "YouTube",
    href: "https://www.youtube.com/channel/UCMF0xyE1W_UxoCP5afVn3bQ",
    icon: (
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M4 4.5h16a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3ZM10 8.5v7l6-3.5Z"
      />
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/studio.shivdev/",
    icon: (
      <>
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="5.5" />
          <circle cx="12" cy="12" r="4.2" />
        </g>
        <circle cx="17.3" cy="6.7" r="1.4" fill="currentColor" />
      </>
    ),
  },
  {
    label: "Spotify",
    href: "https://open.spotify.com/artist/5Db19GAQ3uTyqUOmCrN2B7",
    icon: (
      <g fill="none" stroke="currentColor" strokeLinecap="round">
        <circle cx="12" cy="12" r="10" strokeWidth="2" />
        <path strokeWidth="2" d="M7 9.2c3.5-1 7.2-.7 10.3 1" />
        <path strokeWidth="1.7" d="M7.6 12.5c2.9-.8 5.9-.5 8.5.9" />
        <path strokeWidth="1.5" d="M8.2 15.6c2.3-.6 4.6-.4 6.7.7" />
      </g>
    ),
  },
  {
    label: "YouTube Music",
    href: "https://music.youtube.com/channel/UC3qIAbgrtJ2aj3ECT9UdrOA",
    icon: (
      <>
        <g fill="none" stroke="currentColor">
          <circle cx="12" cy="12" r="10" strokeWidth="2" />
          <circle cx="12" cy="12" r="5.5" strokeWidth="1.5" />
        </g>
        <path fill="currentColor" d="M10.3 9.3 15 12l-4.7 2.7Z" />
      </>
    ),
  },
];

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul
      aria-label="Follow Studio ShivDev"
      // Two by two on phones, one line from 640px up.
      className={`grid w-fit grid-cols-2 gap-x-8 sm:flex sm:items-center sm:justify-center sm:gap-x-6 ${className}`}
    >
      {LINKS.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            target="_blank"
            rel="noopener"
            className="ds-tap gap-2 text-[15px] transition-colors hover:text-accent"
          >
            <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" className="shrink-0">
              {l.icon}
            </svg>
            {l.label}
            <span className="sr-only"> (opens in new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
