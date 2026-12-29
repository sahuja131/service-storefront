import { Icon } from "./Icons";

// A local vector illustration. Nothing is fetched at build or render time.
export default function Illustration() {
  return (
    <svg aria-hidden="true" viewBox="0 0 560 410" fill="none" width="560" height="410">
      <defs>
        <linearGradient id="base" x2="1" y2=".8">
          <stop stopColor="#ceddff"/><stop offset="1" stopColor="#83a6ff"/>
        </linearGradient>
        <linearGradient id="glass" x2=".4" y2="1">
          <stop stopColor="#eff6ff" stopOpacity=".84"/><stop offset="1" stopColor="#c0d6ff" stopOpacity=".85"/>
        </linearGradient>
        <linearGradient id="blue" x2=".8" y2="1">
          <stop stopColor="#82b4ff"/><stop offset=".52" stopColor="#396dff"/><stop offset="1" stopColor="#1542e6"/>
        </linearGradient>
        <linearGradient id="edge">
          <stop stopColor="#4775ff"/><stop offset=".47" stopColor="#224de5"/>
          <stop offset=".5" stopColor="#4d7dff"/><stop offset=".54" stopColor="#132eb6"/>
          <stop offset="1" stopColor="#1d4ee6"/>
        </linearGradient>
        <filter id="shade" x="-50%" y="-75%" width="200%" height="250%">
          <feGaussianBlur stdDeviation="15"/>
        </filter>
        <path id="tile" d="M-139 -9 -17 -77Q0 -86 17 -77L139 -9Q155 0 139 9L17 77Q0 86 -17 77L-139 9Q-155 0 -139 -9Z"/>
        <path id="lip" d="M-147 0V14Q-147 19 -139 23L-17 91Q0 100 17 91L139 23Q147 19 147 14V0Z"/>
        <pattern id="lattice" width="40" height="22" patternUnits="userSpaceOnUse">
          <path d="M0 0 40 22M0 22 40 0" stroke="white" strokeOpacity=".35" strokeWidth=".8"/>
        </pattern>
      </defs>

      <g stroke="#89a8f7" strokeWidth="1.25" strokeLinejoin="round">
        <path d="M20 151 90 190 176 142M63 295 184 228M402 270 500 215 548 242M321 137 456 62"/>
        <path strokeDasharray="4 5" d="m30 233 89-49L46 143M99 78 499 300M63 318 523 62M152 344l96-54M339 373 541 260M216 42l230 127"/>
      </g>
      {[[20,151],[90,190],[500,215],[548,242],[152,344],[446,169],[339,373]].map(([x,y]) =>
        <circle key={x} cx={x} cy={y} r="4" fill="white" stroke="#4c7aff" strokeWidth="2"/>)}
      <g transform="translate(274 268)">
        <use href="#tile" y="22" fill="#315dce" opacity=".33" filter="url(#shade)"/>
        <use href="#lip" fill="url(#edge)"/>
        <use href="#tile" fill="url(#base)" stroke="#f8fcff" strokeWidth="2"/>
        <use href="#tile" fill="url(#lattice)"/>
        <use href="#tile" y="-12" fill="#1644c1" opacity=".35" filter="url(#shade)"/>
        <path d="M-146 0V-136M146 0V-136M0 82V-54" stroke="#537be8" strokeDasharray="3 4"/>
      </g>
      <g transform="translate(274 201)">
        <use href="#lip" fill="url(#base)" stroke="#658ffe"/>
        <use href="#tile" fill="url(#glass)" stroke="#fff" strokeWidth="2"/>
        <use href="#tile" transform="scale(.83)" stroke="#6592ff" strokeDasharray="4 5"/>
        <use href="#tile" y="-10" transform="scale(.94)" fill="#2954ee" opacity=".44" filter="url(#shade)"/>
        <path d="M-146 0V-69M146 0V-69M0 82V13" stroke="#537be8" strokeDasharray="3 4"/>
      </g>
      <g transform="translate(274 132)">
        <use href="#lip" fill="url(#edge)" stroke="#1c4ae3"/>
        <use href="#tile" fill="url(#blue)" stroke="#b9d7ff" strokeWidth="1.8"/>
        <use href="#tile" transform="scale(.91)" stroke="white" strokeOpacity=".32"/>
        <path transform="matrix(1 .55 -1 .55 0 0)" d="M-23 -17 -40 0 -23 17M23 -17 40 0 23 17M6 -26 -6 26"
          stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M39 71l8-4m7-4 8-4m7-4 8-4" stroke="#8de9ff" strokeWidth="3" strokeLinecap="round"/>
      </g>
      {([
        [90, 109, "automation"], [453, 67, "engineering"], [490, 284, "analytics"],
      ] as const).map(([x,y,icon]) => (
        <g transform={`translate(${x} ${y})`} key={icon} color="#2455ed">
          <rect x="-28" y="-14" width="56" height="56" rx="16" fill="#1d4ad0" opacity=".23" filter="url(#shade)"/>
          <rect x="-28" y="-25" width="56" height="56" rx="15" fill="#d2e1ff" stroke="#b8ceff"/>
          <rect x="-28" y="-28" width="56" height="56" rx="15" fill="white" stroke="#d0dfff"/>
          <g transform="translate(-14 -14)"><Icon name={icon} size={28}/></g>
        </g>
      ))}
      <g stroke="#5a86f8" strokeWidth="2" strokeLinecap="round">
        <path d="M163 39h10m-5-5v10M449 356h10m-5-5v10M57 289h10m-5-5v10M512 142h10m-5-5v10"/>
      </g>
    </svg>
  );
}
