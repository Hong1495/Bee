/** Original vector scene: a quiet mountain observatory beneath northern skies. */
export function AmbientObservatory({ active }: { active: boolean }) {
  const stars = [
    [332, 134, 1.5], [386, 94, 1.2], [442, 152, 1.8], [496, 84, 1.3], [540, 132, 1.4],
    [594, 74, 2.0], [644, 118, 1.2], [698, 94, 1.6], [748, 148, 1.4], [804, 102, 1.8],
    [846, 162, 1.2], [412, 198, 1.2], [568, 186, 1.3], [712, 196, 1.5], [634, 232, 1.1],
    [470, 240, 1.4], [782, 224, 1.2], [358, 258, 1.3], [838, 250, 1.4], [520, 268, 1.2],
  ] as const;
  return <svg className={`radio-scene-art observatory-art ${active ? 'is-performing' : ''}`} viewBox="0 0 1200 670" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <linearGradient id="obsSky" x2="0" y2="1">
        <stop stopColor="var(--obs-sky-top)" />
        <stop offset=".55" stopColor="var(--obs-sky-mid)" />
        <stop offset="1" stopColor="var(--obs-sky-bot)" />
      </linearGradient>
      <linearGradient id="obsMilkyWay" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#89c9c7" stopOpacity="0" />
        <stop offset=".5" stopColor="#a7e2dd" stopOpacity=".14" />
        <stop offset="1" stopColor="#89c9c7" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="obsAurora1" x2="1" y2="0">
        <stop stopColor="#6ed4be" stopOpacity="0" />
        <stop offset=".35" stopColor="#8ce6cd" stopOpacity=".46" />
        <stop offset=".68" stopColor="#6ebad1" stopOpacity=".38" />
        <stop offset="1" stopColor="#6ed4be" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="obsAurora2" x2="1" y2="0">
        <stop stopColor="#92d8c7" stopOpacity="0" />
        <stop offset=".5" stopColor="#b5f0de" stopOpacity=".32" />
        <stop offset="1" stopColor="#7bb9cb" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="obsAurora3" x2="1" y2="0">
        <stop stopColor="#70d1c8" stopOpacity="0" />
        <stop offset=".45" stopColor="#a2f3df" stopOpacity=".24" />
        <stop offset="1" stopColor="#70d1c8" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="obsDome" x2="0" y2="1">
        <stop stopColor="var(--obs-dome-top)" />
        <stop offset=".55" stopColor="var(--obs-dome-mid)" />
        <stop offset="1" stopColor="var(--obs-dome-bot)" />
      </linearGradient>
      <linearGradient id="obsBrass" x2="1" y2="1">
        <stop stopColor="#eed49c" />
        <stop offset=".5" stopColor="#b99658" />
        <stop offset="1" stopColor="#755b2f" />
      </linearGradient>
      <radialGradient id="deskLampGlow">
        <stop stopColor="#ffe7b0" stopOpacity=".56" />
        <stop offset=".55" stopColor="#ebb86d" stopOpacity=".18" />
        <stop offset="1" stopColor="#ebb86d" stopOpacity="0" />
      </radialGradient>
    </defs>

    <rect className="radio-scene-ground" width="1200" height="670" />
    <g className="observatory-interior">
      {/* Night sky behind the dome aperture */}
      <rect x="240" y="20" width="720" height="465" fill="url(#obsSky)" />
      <path d="M270 360L790 40L940 130L420 440Z" fill="url(#obsMilkyWay)" />

      {/* Constellations & twinkling starfield */}
      <g stroke="#b7e2df" strokeWidth=".7" opacity=".24" fill="none">
        <path d="M386 94l56 58 54-68 44 48 54-58" />
        <path d="M644 118l54-24 50 54 56-46" />
      </g>
      {stars.map(([cx, cy, r], i) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill="#e6f7f5" className={`obs-star obs-star-${i % 4}`} />)}

      {/* Shooting stars crossing the open sky when playing */}
      {active && <g className="obs-meteors" strokeLinecap="round">
        <path className="obs-meteor obs-meteor-1" d="M740 112l-54 34" stroke="#e9fbf9" strokeWidth="1.8" />
        <path className="obs-meteor obs-meteor-2" d="M510 156l-44 26" stroke="#c8f4ef" strokeWidth="1.5" />
      </g>}

      {/* 3-layer aurora ribbons */}
      <g className="obs-aurora-group">
        <path className="obs-aurora obs-aurora-a" d="M265 218Q420 146 585 202T915 168L925 268Q745 294 580 245T265 288Z" fill="url(#obsAurora1)" />
        <path className="obs-aurora obs-aurora-b" d="M295 256Q465 202 630 248T905 220L905 298Q725 322 575 280T295 318Z" fill="url(#obsAurora2)" />
        <path className="obs-aurora obs-aurora-c" d="M315 186Q490 132 660 176T895 144L895 224Q710 245 555 206T315 242Z" fill="url(#obsAurora3)" />
      </g>

      {/* Distant layered mountain silhouettes & drifting valley mist */}
      <path d="M240 368L342 308L432 342L535 286L648 338L746 292L856 346L960 315V470H240Z" fill="var(--obs-mtn-far)" />
      <path d="M240 404L322 365L428 394L552 344L670 388L792 348L960 398V470H240Z" fill="var(--obs-mtn-near)" />
      <path className="obs-mist" d="M220 424Q420 404 600 422T980 416V470H220Z" fill="#a7d7d4" opacity=".18" />

      {/* Observatory dome shell with wide arched viewing aperture */}
      <path d="M0 0H1200V670H0ZM298 462H902Q895 162 600 58Q305 162 298 462Z" fill="url(#obsDome)" fillRule="evenodd" />

      {/* Dome structural ribs & arch bezel */}
      {[165, 315, 885, 1035].map(x => <path key={x} d={`M${x} 670Q${x + (600 - x) * .35} 260 600 26`} fill="none" stroke="var(--obs-rib)" strokeWidth="2.5" opacity=".48" />)}
      <path d="M298 462Q305 162 600 58Q895 162 902 462" fill="none" stroke="var(--obs-arch-trim)" strokeWidth="6" />
      <path d="M286 462Q294 150 600 44Q906 150 914 462" fill="none" stroke="var(--obs-catwalk)" strokeWidth="4" />

      {/* Side recessed bookcases inside the observatory */}
      {[110, 1018].map(x => <g key={x} transform={`translate(${x} 312)`}>
        <rect width="72" height="148" rx="2" fill="var(--obs-case)" stroke="var(--obs-rib)" strokeWidth="2" />
        {[34, 72, 110].map(y => <path key={y} d={`M4 ${y}h64`} stroke="var(--obs-rib)" strokeWidth="2" />)}
        {[0, 1, 2].map(row => <g key={row} transform={`translate(9 ${row * 38 + 10})`}>
          {[0, 1, 2, 3, 4, 5].map(b => <rect key={b} x={b * 9} y={(b % 2) * 3} width="7" height={24 - (b % 2) * 3} fill={['#4d6b70', '#6c5a47', '#3f5a60', '#7c654d'][b % 4]} rx=".6" />)}
        </g>)}
      </g>)}

      {/* Upper catwalk gallery */}
      <rect x="240" y="458" width="720" height="14" fill="var(--obs-catwalk)" />
      <path d="M260 458v-26h680v26" fill="none" stroke="var(--obs-rib)" strokeWidth="2.2" />
      {Array.from({ length: 19 }, (_, i) => <path key={i} d={`M${278 + i * 36} 432v26`} stroke="var(--obs-rib)" strokeWidth="1.6" />)}

      {/* Lower observatory floor */}
      <path d="M0 545H1200V670H0Z" fill="var(--obs-floor)" />
      <path d="M180 545H1020" stroke="var(--obs-rib)" strokeWidth="3" />

      {/* Central Brass Refractor Telescope on grounded tripod/pier */}
      <g transform="translate(556 554)">
        <ellipse cx="0" cy="4" rx="88" ry="8" fill="#0c1214" opacity=".45" />
        <path d="M0-136L-58 0M0-136L4 4M0-136L56 0" stroke="#2c3c3f" strokeWidth="8" strokeLinecap="round" />
        <path d="M-30-66h58" stroke="#4d6368" strokeWidth="3" />
        <circle cx="0" cy="-144" r="14" fill="#3a4c50" stroke="#789297" strokeWidth="2" />
        <g className="obs-scope-tube">
          <g transform="translate(0 -146) rotate(-32)">
            <rect x="-118" y="-12" width="234" height="24" rx="4" fill="url(#obsBrass)" stroke="#5b4621" strokeWidth="1.4" />
            <rect x="96" y="-15" width="34" height="30" rx="3" fill="#cfa96a" stroke="#5b4621" strokeWidth="1.4" />
            <rect x="-148" y="-6" width="30" height="12" rx="2" fill="#415256" />
            <rect x="-162" y="-3" width="15" height="6" rx="1.5" fill="#d9be85" />
            <rect x="-54" y="-26" width="66" height="7" rx="2" fill="#9a7d48" />
            <path d="M-38-19v7m34-7v7" stroke="#5b4621" strokeWidth="2.5" />
          </g>
        </g>
      </g>

      {/* Quiet bench (left) */}
      <g transform="translate(342 574)">
        <ellipse cx="0" cy="3" rx="58" ry="5" fill="#0d1416" opacity=".36" />
        <rect x="-56" y="-28" width="112" height="9" rx="2" fill="#2b383c" />
        <path d="M-44-19v19M44-19v19" stroke="#1e272a" strokeWidth="5.5" strokeLinecap="round" />
      </g>

      {/* Study desk with star chart, authentic armillary sphere & weighted banker's lamp */}
      <g transform="translate(835 566)">
        <ellipse cx="0" cy="4" rx="74" ry="6" fill="#0d1416" opacity=".4" />
        <rect x="-58" y="-56" width="116" height="9" fill="#2c241e" />
        <path d="M-24-51h12M12-51h12" stroke="#6f5a46" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="-68" y="-66" width="136" height="10" rx="2" fill="#41362c" />
        <path d="M-56-56v56M56-56v56" stroke="#261f1a" strokeWidth="6" strokeLinecap="round" />
        {/* Star chart sheet */}
        <path d="M-52-68h54l10 5h-56Z" fill="#ddd5c2" opacity=".82" />
        {/* Tilted Brass Armillary Sphere resting flush on desktop */}
        <g transform="translate(-26 -86)">
          <path d="M-9 20h18M0 15v5" stroke="#a6844b" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M0-15A15 15 0 0 1 0 15" fill="none" stroke="#9d7d47" strokeWidth="1.6" />
          <path d="M-7 13L7-13" stroke="#d9b773" strokeWidth="1.3" strokeLinecap="round" />
          <circle r="13" fill="none" stroke="#c8a463" strokeWidth="1.4" />
          <g className="obs-armillary-ring">
            <ellipse rx="13" ry="4.5" transform="rotate(-24)" fill="none" stroke="#e4c380" strokeWidth="1.2" />
            <ellipse rx="13" ry="4.5" transform="rotate(24)" fill="none" stroke="#c8a463" strokeWidth="1.1" />
          </g>
          <circle r="2.8" fill="#6d999e" stroke="#e4c380" strokeWidth=".7" />
        </g>
        {/* Weighted Brass Banker's Desk Lamp */}
        <circle cx="24" cy="-92" r="58" fill="url(#deskLampGlow)" className="obs-lamp-glow" />
        <rect x="24" y="-70" width="22" height="4" rx="1.5" fill="#b59457" stroke="#6e5429" strokeWidth=".8" />
        <path d="M35-70V-96Q35-108 24-108v5" fill="none" stroke="#c5a15e" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M10-92Q12-104 24-104T38-92Z" fill="#cfa963" stroke="#755a2c" strokeWidth="1.2" />
        <ellipse cx="24" cy="-91" rx="7" ry="2.6" fill="#fff0be" opacity=".9" />
      </g>

      {/* Quiet floating stardust motes when playing */}
      {active && <g className="obs-motes" fill="#cceee8">
        <circle className="obs-mote obs-mote-1" cx="465" cy="360" r="1.8" opacity=".4" />
        <circle className="obs-mote obs-mote-2" cx="620" cy="325" r="1.5" opacity=".35" />
        <circle className="obs-mote obs-mote-3" cx="730" cy="375" r="1.7" opacity=".38" />
      </g>}
    </g>
  </svg>;
}
