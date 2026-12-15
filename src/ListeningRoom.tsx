/** Original vector scene: a mid-century coastal listening room with turntable and tube amp. */
export function ListeningRoom({ active }: { active: boolean }) {
  const sleeveColors = ['#9c5942', '#526c7a', '#b68950', '#6a7459', '#7d565e', '#4c6066', '#c29b6b', '#876351'];
  return <svg className={`radio-scene-art listening-room-art ${active ? 'is-performing' : ''}`} viewBox="0 0 1200 670" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <linearGradient id="roomSky" x2="0" y2="1">
        <stop stopColor="var(--room-sky-top)" />
        <stop offset=".48" stopColor="var(--room-sky-mid)" />
        <stop offset="1" stopColor="var(--room-sky-bot)" />
      </linearGradient>
      <linearGradient id="roomSea" x2="0" y2="1">
        <stop stopColor="var(--room-sea-top)" />
        <stop offset=".5" stopColor="var(--room-sea-mid)" />
        <stop offset="1" stopColor="var(--room-sea-bot)" />
      </linearGradient>
      <linearGradient id="walnutWall" x2="0" y2="1">
        <stop stopColor="var(--room-walnut-top)" />
        <stop offset="1" stopColor="var(--room-walnut-bot)" />
      </linearGradient>
      <linearGradient id="roomFloor" x2="0" y2="1">
        <stop stopColor="var(--room-floor-top)" />
        <stop offset="1" stopColor="var(--room-floor-bot)" />
      </linearGradient>
      <linearGradient id="curtainSheer" x2="0" y2="1">
        <stop stopColor="var(--room-curtain-top)" stopOpacity=".56" />
        <stop offset="1" stopColor="var(--room-curtain-bot)" stopOpacity=".4" />
      </linearGradient>
      <linearGradient id="lighthouseBeam" x1="0" y1="0" x2="1" y2="0">
        <stop stopColor="#fff2c8" stopOpacity=".56" />
        <stop offset="1" stopColor="#fff2c8" stopOpacity="0" />
      </linearGradient>
      <radialGradient id="tubeGlow">
        <stop stopColor="#ffb766" stopOpacity=".82" />
        <stop offset=".55" stopColor="#e47a38" stopOpacity=".24" />
        <stop offset="1" stopColor="#e47a38" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="speakerCloth" x2="0" y2="1">
        <stop stopColor="var(--room-grille-top)" />
        <stop offset="1" stopColor="var(--room-grille-bot)" />
      </linearGradient>
    </defs>

    <rect className="radio-scene-ground" width="1200" height="670" />
    <g className="listening-interior">
      {/* Plaster upper walls & slatted walnut paneling */}
      <rect width="1200" height="515" fill="var(--room-wall)" />
      <rect x="0" y="0" width="230" height="515" fill="url(#walnutWall)" />
      <rect x="970" y="0" width="230" height="515" fill="url(#walnutWall)" />
      {Array.from({ length: 9 }, (_, i) => <g key={i}>
        <path d={`M${24 + i * 24} 0v515`} stroke="#38251a" strokeWidth="2" opacity=".48" />
        <path d={`M${992 + i * 24} 0v515`} stroke="#38251a" strokeWidth="2" opacity=".48" />
      </g>)}

      {/* Wide panoramic coastal window */}
      <rect x="275" y="54" width="650" height="316" rx="4" fill="url(#roomSky)" />
      {/* Sun / moon glow & ocean horizon */}
      <circle cx="660" cy="208" r="34" fill="var(--room-sun)" opacity=".82" />
      <rect x="275" y="232" width="650" height="138" fill="url(#roomSea)" />
      <path d="M275 232h650" stroke="var(--room-horizon)" strokeWidth="1.5" opacity=".62" />

      {/* Layered ocean shimmer waves */}
      <g className="room-waves" stroke="var(--room-horizon)" strokeLinecap="round">
        <g className="room-wave-1" opacity=".58">
          <path d="M620 248h78M608 278h88" strokeWidth="2.1" />
        </g>
        <g className="room-wave-2" opacity=".48">
          <path d="M634 262h54M638 294h42M648 310h24" strokeWidth="1.8" />
        </g>
      </g>

      {/* Distant headland & lighthouse */}
      <path d="M275 232L375 210L465 227L512 232Z" fill="var(--room-headland)" opacity=".72" />
      <g transform="translate(382 212)">
        <path d="M-4 0l2-20h4l2 20Z" fill="#f0e4d2" />
        <circle cy="-22" r="2.6" fill="#ffe89e" />
        {active && <polygon className="room-lighthouse-beam" points="0,-22 118,-36 118,-10" fill="url(#lighthouseBeam)" />}
      </g>

      {/* Sheer curtains framing the panoramic window */}
      <path d="M254 46h692" stroke="#3f2c20" strokeWidth="4" strokeLinecap="round" />
      <path className="room-curtain-l" d="M275 50h72q-12 160 8 318h-80Z" fill="url(#curtainSheer)" />
      <path className="room-curtain-r" d="M853 50h72v318h-80q20-158 8-318Z" fill="url(#curtainSheer)" />

      {/* Window mullions & sill */}
      <rect x="275" y="54" width="650" height="316" rx="4" fill="none" stroke="#4c3628" strokeWidth="10" />
      <path d="M490 54v316M710 54v316" stroke="#4c3628" strokeWidth="6" />
      <rect x="262" y="366" width="676" height="12" rx="2" fill="#5c4231" />

      {/* Hardwood floor & woven rug */}
      <rect y="515" width="1200" height="155" fill="url(#roomFloor)" />
      <path d="M205 582H995L1070 656H130Z" fill="var(--room-rug)" stroke="var(--room-rug-edge)" strokeWidth="2" />
      <path d="M235 594H965L1025 645H175Z" fill="none" stroke="var(--room-rug-trim)" strokeWidth="2" opacity=".55" />

      {/* Left & right grounded vintage floor-standing speakers */}
      {[292, 834].map((x, idx) => <g key={x} transform={`translate(${x} 388)`}>
        <ellipse cx="37" cy="140" rx="42" ry="6" fill="#231811" opacity=".32" />
        <rect width="74" height="128" rx="3" fill="#4c3527" stroke="#2f2017" strokeWidth="2" />
        <rect x="7" y="8" width="60" height="112" rx="2" fill="url(#speakerCloth)" />
        <circle cx="37" cy="39" r="10" fill="#4f4034" opacity=".24" />
        <circle className={`room-woofer room-woofer-${idx}`} cx="37" cy="84" r="20" fill="#4f4034" opacity=".28" />
        <circle cx="37" cy="84" r="8" fill="#3a2e25" opacity=".24" />
        {active && <circle className={`room-soundwave room-soundwave-${idx}`} cx="37" cy="84" r="24" fill="none" stroke="#e9c89f" strokeWidth="1.5" />}
        <path d="M12 128v11M62 128v11" stroke="#2f2017" strokeWidth="5" strokeLinecap="round" />
      </g>)}

      {/* Mid-century walnut console & vinyl shelves */}
      <g transform="translate(390 398)">
        <ellipse cx="210" cy="140" rx="210" ry="8" fill="#231811" opacity=".34" />
        <rect width="420" height="114" rx="4" fill="#5c4130" stroke="#3b281c" strokeWidth="2" />
        <rect x="14" y="14" width="392" height="84" fill="#3a281d" />
        <path d="M144 14v84M276 14v84" stroke="#5c4130" strokeWidth="5" />
        {[0, 1, 2].map(bay => <g key={bay} transform={`translate(${22 + bay * 132} 22)`}>
          {Array.from({ length: 16 }, (_, r) => <rect key={r} x={r * 6.8} y={(r % 3) * 1.5} width="5.2" height={74 - (r % 3) * 1.5} fill={sleeveColors[(bay * 5 + r) % sleeveColors.length]} rx=".6" />)}
        </g>)}
        <path d="M24 114l-6 26M396 114l6 26M210 114v24" stroke="#3b281c" strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* Flush Turntable on left side of console top (y=398) */}
      <g transform="translate(425 382)">
        <rect width="124" height="16" rx="2" fill="#442f22" stroke="#2b1c14" strokeWidth="1.4" />
        {/* Raised platter & spinning vinyl sheen */}
        <rect x="14" y="-4" width="68" height="4" rx="1" fill="#8f9aa6" />
        <ellipse cx="48" cy="-4" rx="33" ry="3.5" fill="#17191d" />
        <g className="room-platter-spin">
          <path d="M22-4h18m12 0h18" stroke="#646d7a" strokeWidth="1" opacity=".65" />
        </g>
        <ellipse cx="48" cy="-4.5" rx="10" ry="1.6" fill="#d48c55" />
        {/* Armrest post + articulated tonearm lifting clockwise onto vinyl when active */}
        <path d="M92 0v2" stroke="#7d8896" strokeWidth="2" strokeLinecap="round" />
        <circle cx="106" cy="-2" r="4.5" fill="#9aa5b1" stroke="#4f5863" strokeWidth="1" />
        <g className="room-tonearm">
          <path d="M106-2L78 1.5" stroke="#d5dde5" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="72" y="0" width="7" height="3" rx=".6" fill="#2d343c" />
        </g>
      </g>

      {/* Flush Vacuum-tube Amplifier with Dual VU Meters, Power Switch & Tube Sockets */}
      <g transform="translate(625 374)">
        <rect width="132" height="24" rx="2" fill="#292b30" stroke="#16171a" strokeWidth="1.4" />
        <rect x="7" y="4" width="118" height="16" rx="1.5" fill="#45484f" />
        {/* Power toggle switch + warm indicator LED on left */}
        <circle cx="16" cy="8" r="1.4" fill={active ? '#ff9f4d' : '#6b707a'} />
        <path d="M16 12v4" stroke="#cfd5de" strokeWidth="1.8" strokeLinecap="round" />
        {/* Dual backlit analog VU meters */}
        {[26, 60].map((mx, idx) => <g key={mx} transform={`translate(${mx} 6)`}>
          <rect width="26" height="12" rx="1.5" fill="#f0dfb8" stroke="#23252a" strokeWidth="1" />
          <path d="M5 9q8-5 16 0" fill="none" stroke="#855a34" strokeWidth=".8" opacity=".6" />
          <path className={idx ? 'room-vu-r' : 'room-vu-l'} d="M13 11L9 3" stroke="#2d261f" strokeWidth="1.2" strokeLinecap="round" />
        </g>)}
        {/* Volume / selector knobs */}
        <circle cx="100" cy="12" r="3.5" fill="#d9a55b" />
        <circle cx="114" cy="12" r="3.5" fill="#d9a55b" />
        {/* Four vacuum tubes seated cleanly in metallic sockets */}
        {[34, 54, 74, 94].map((tx, idx) => <g key={tx} transform={`translate(${tx} 0)`}>
          <circle cy="-10" r="22" fill="url(#tubeGlow)" className={`room-tube-glow room-tube-${idx % 2}`} />
          <path d="M-5-3V-15a5 5 0 0 1 10 0V-3Z" fill="#d9c6b0" fillOpacity=".36" stroke="#c8b39a" strokeWidth=".8" />
          <rect x="-2" y="-14" width="4" height="10" rx="1" fill="#ff9f4d" className="room-tube-filament" />
          <rect x="-6" y="-4" width="12" height="4.5" rx="1" fill="#1e2025" stroke="#535760" strokeWidth=".6" />
        </g>)}
      </g>

      {/* Grounded potted plant (left) with connected stems */}
      <g transform="translate(178 492)">
        <ellipse cx="0" cy="31" rx="26" ry="5" fill="#231811" opacity=".32" />
        <path d="M-20-16h40l-6 46h-28Z" fill="#b36d4b" stroke="#7c472e" strokeWidth="1.5" />
        <path d="M-22-16h44v6h-44Z" fill="#c27a57" stroke="#7c472e" strokeWidth="1.2" />
        <g className="room-plant">
          <path d="M0-16Q-22-56-46-78M0-16Q-5-66 16-96M0-16Q24-52 48-72" fill="none" stroke="#4b684b" strokeWidth="3.2" strokeLinecap="round" />
          <ellipse cx="-46" cy="-78" rx="22" ry="11" transform="rotate(-24 -46 -78)" fill="#567855" />
          <ellipse cx="16" cy="-98" rx="20" ry="12" transform="rotate(14 16 -98)" fill="#62865f" />
          <ellipse cx="48" cy="-72" rx="21" ry="10" transform="rotate(28 48 -72)" fill="#4c6b4c" />
        </g>
      </g>

      {/* Soft sunlit motes when playing */}
      {active && <g className="room-motes" fill="#fff0d1">
        <circle className="room-mote room-mote-1" cx="440" cy="190" r="2.2" opacity=".45" />
        <circle className="room-mote room-mote-2" cx="560" cy="240" r="1.8" opacity=".38" />
        <circle className="room-mote room-mote-3" cx="690" cy="175" r="2.1" opacity=".4" />
        <circle className="room-mote room-mote-4" cx="765" cy="260" r="1.7" opacity=".35" />
      </g>}
    </g>
  </svg>;
}
