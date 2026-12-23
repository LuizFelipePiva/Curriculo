export default function DeveloperIllustration() {
  return (
    <svg className="developer-illustration" viewBox="0 0 560 440" role="img" aria-label="Ilustração de desenvolvimento de software">
      <defs>
        <linearGradient id="screenGradient" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#6244d9" />
          <stop offset="1" stopColor="#263c93" />
        </linearGradient>
        <linearGradient id="tileGradient" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#1cdbd1" />
          <stop offset="1" stopColor="#137c9e" />
        </linearGradient>
        <filter id="softGlow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
      </defs>
      <ellipse cx="288" cy="359" rx="211" ry="22" fill="#22204c" opacity=".8" />
      <ellipse cx="288" cy="196" rx="176" ry="142" fill="#713cff" opacity=".17" filter="url(#softGlow)" />

      <g fill="none" stroke="#d7d4ee" strokeLinecap="round" strokeLinejoin="round" strokeWidth="15" opacity=".9">
        <path d="m105 280-20 19 20 19M434 279l20 20-20 19" />
        <path d="m206 339 14 29h133l14-29" />
      </g>
      <rect x="123" y="106" width="305" height="226" rx="17" fill="#a5a9ed" opacity=".16" />
      <rect x="135" y="95" width="300" height="225" rx="15" fill="url(#screenGradient)" stroke="#8582ff" strokeWidth="4" />
      <rect x="151" y="111" width="268" height="184" rx="8" fill="#10132f" />
      <rect x="151" y="111" width="268" height="27" rx="8" fill="#20234b" />
      <circle cx="168" cy="124" r="4" fill="#ff769b" />
      <circle cx="183" cy="124" r="4" fill="#f3bd67" />
      <circle cx="198" cy="124" r="4" fill="#6fd9bb" />
      <g strokeLinecap="round" strokeWidth="4">
        <path d="M183 158h26m-26 14h68m-68 14h113m-113 14h88m-88 14h150m-150 14h109m-109 14h54" stroke="#49cce0" />
        <path d="M183 158h9m-9 28h18m-18 28h13m-13 28h18" stroke="#f4cb70" />
      </g>
      <path d="M250 320h71l16 33h-103z" fill="#8f9ce0" />
      <path d="M222 353h126l14 11H207z" fill="#c6c7f0" />

      <g transform="translate(397 55)">
        <rect width="100" height="100" rx="17" fill="url(#tileGradient)" stroke="#58e1d7" strokeWidth="2" />
        <path d="M21 57c0-12 9-21 21-21 8-17 35-13 37 6 13 0 19 18 7 26H34c-8 0-13-4-13-11Z" fill="#d2fbff" opacity=".92" />
        <path d="M51 74v-19m-8 8 8-8 8 8" fill="none" stroke="#137c9e" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
      </g>
      <g transform="translate(406 245)">
        <rect width="78" height="111" rx="15" fill="#4a39c7" stroke="#806cff" strokeWidth="3" />
        <rect x="9" y="15" width="60" height="77" rx="8" fill="#13243c" />
        <circle cx="39" cy="102" r="3" fill="#d8d5ff" />
        <circle cx="39" cy="53" r="24" fill="#22a9b5" opacity=".65" />
        <path d="m28 53 8 8 15-17" fill="none" stroke="#dcffff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5" />
      </g>
      <g transform="translate(72 151)">
        <rect width="78" height="64" rx="12" fill="url(#tileGradient)" />
        <path d="m34 18-14 14 14 14m11-28 14 14-14 14" fill="none" stroke="#e0ffff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
      </g>
      <g transform="translate(73 70)">
        <rect width="75" height="58" rx="11" fill="#25246a" stroke="#6b64ee" strokeWidth="2" />
        <path d="M18 18h39m-39 9h27m-27 9h34" stroke="#34d2d7" strokeLinecap="round" strokeWidth="3" />
      </g>
      <g fill="none" stroke="#d5d3ec" strokeWidth="10">
        <path d="m470 176 7-11 13 5 5 13-9 9 2 14-12 8-12-5-12 6-10-9 1-13-8-10 5-12 13-3z" />
        <path d="m72 245 6-9 11 4 4 11-7 8 1 11-10 6-10-4-10 5-8-7 1-11-7-8 4-10 11-2z" />
      </g>
      <g fill="#8478ff">
        <circle cx="470" cy="198" r="7" />
        <circle cx="80" cy="261" r="6" />
        <circle cx="348" cy="62" r="4" />
        <circle cx="116" cy="345" r="4" />
      </g>
    </svg>
  )
}
