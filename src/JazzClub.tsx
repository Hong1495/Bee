/** Original vector scene: an intimate late-night jazz lounge stage with quartet. */
function JazzFloatingNotes() {
  return <g className="jazz-floating-notes" fill="currentColor" stroke="currentColor" strokeLinecap="round">
    {[0, 1, 2].map(phrase => <g key={phrase} className={`jazz-note-phrase jazz-note-phrase-${phrase}`}>
      <g transform={`translate(${836 + phrase * 8} ${432 - phrase * 10}) rotate(${-8 + phrase * 7})`}>
        <ellipse cx="0" cy="0" rx="3.4" ry="2.3" transform="rotate(-22)" stroke="none" />
        <path d="M3 0v-14l10-3v14" fill="none" strokeWidth="1.5" />
        <ellipse cx="10" cy="-3" rx="3.4" ry="2.3" transform="rotate(-22 10 -3)" stroke="none" />
      </g>
    </g>)}
  </g>;
}

export function JazzClub({ active }: { active: boolean }) {
  return <svg className={`radio-scene-art jazz-club-art ${active ? 'is-performing' : ''}`} viewBox="0 0 1200 670" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <linearGradient id="jazzWall" x2="0" y2="1">
        <stop stopColor="var(--jazz-wall-top)" />
        <stop offset=".55" stopColor="var(--jazz-wall-mid)" />
        <stop offset="1" stopColor="var(--jazz-wall-bot)" />
      </linearGradient>
      <linearGradient id="jazzCeiling" x2="0" y2="1">
        <stop stopColor="var(--jazz-ceiling-top)" />
        <stop offset="1" stopColor="var(--jazz-ceiling-bot)" />
      </linearGradient>
      <linearGradient id="jazzStage" x2="0" y2="1">
        <stop stopColor="var(--jazz-stage-top)" />
        <stop offset=".38" stopColor="var(--jazz-stage-mid)" />
        <stop offset="1" stopColor="var(--jazz-stage-bot)" />
      </linearGradient>
      <linearGradient id="jazzCurtain" x2="0" y2="1">
        <stop stopColor="var(--jazz-curtain-top)" />
        <stop offset="1" stopColor="var(--jazz-curtain-bot)" />
      </linearGradient>
      <linearGradient id="jazzSpot" x2="0" y2="1">
        <stop stopColor="#ffe5ab" stopOpacity=".36" />
        <stop offset=".55" stopColor="#f2c472" stopOpacity=".13" />
        <stop offset="1" stopColor="#f2c472" stopOpacity="0" />
      </linearGradient>
      <radialGradient id="sconceGlow">
        <stop stopColor="#ffd788" stopOpacity=".6" />
        <stop offset=".5" stopColor="#ebaa4e" stopOpacity=".18" />
        <stop offset="1" stopColor="#ebaa4e" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="brassSax" x2="1" y2="1">
        <stop stopColor="#f7d88b" />
        <stop offset=".5" stopColor="#cf9b43" />
        <stop offset="1" stopColor="#8f6321" />
      </linearGradient>
      <linearGradient id="bassWood" x2="1" y2="0">
        <stop stopColor="#6c3921" />
        <stop offset=".5" stopColor="#a05d35" />
        <stop offset="1" stopColor="#562c18" />
      </linearGradient>
      <linearGradient id="jazzSuit" x1="0" y1="0" x2="1" y2=".5">
        <stop stopColor="#273140" />
        <stop offset=".5" stopColor="#1a212c" />
        <stop offset="1" stopColor="#131821" />
      </linearGradient>
      <pattern id="brickPattern" width="44" height="22" patternUnits="userSpaceOnUse">
        <path d="M0 11h44M22 0v11M0 11v11M44 11v11" stroke="#1d2633" strokeWidth="1" opacity=".22" />
      </pattern>
    </defs>

    <rect className="radio-scene-ground" width="1200" height="670" />
    <g className="jazz-interior">
      {/* Main lounge architecture & ceiling perspective */}
      <rect width="1200" height="670" fill="url(#jazzWall)" />
      <rect width="1200" height="520" fill="url(#brickPattern)" />
      <path d="M0 0H1200L995 88H205Z" fill="url(#jazzCeiling)" />
      {[0, 1, 2].map(i => {
        const y = 26 + i * 26;
        const inset = 62 + i * 58;
        return <path key={i} d={`M${inset} ${y}H${1200 - inset}`} stroke="var(--jazz-beam)" strokeWidth={4 - i * .8} opacity=".55" />;
      })}

      {/* Side velvet drapery */}
      <path d="M0 0H188L142 525H0Z" fill="url(#jazzCurtain)" />
      <path d="M1200 0H1012L1058 525H1200Z" fill="url(#jazzCurtain)" />
      {[34, 78, 122].map(x => <path key={x} d={`M${x} 0Q${x - 10} 260 ${x - 24} 525`} stroke="#50627d" strokeWidth="2" opacity=".32" fill="none" />)}
      {[1166, 1122, 1078].map(x => <path key={x} d={`M${x} 0Q${x + 10} 260 ${x + 24} 525`} stroke="#50627d" strokeWidth="2" opacity=".32" fill="none" />)}

      {/* Recessed arched brick backdrop behind stage */}
      <path d="M236 492V186Q600 42 964 186V492Z" fill="var(--jazz-recess)" stroke="#7c6344" strokeWidth="4" />
      <path d="M260 492V198Q600 66 940 198V492Z" fill="var(--jazz-recess)" opacity=".88" />
      <path d="M260 492V198Q600 66 940 198V492Z" fill="url(#brickPattern)" opacity=".75" />

      {/* Framed vinyl / jazz poster niches on side walls */}
      {[196, 960].map((x, idx) => <g key={x} transform={`translate(${x} 248)`}>
        <rect width="44" height="58" rx="3" fill="#1e2736" stroke="#8b6f4a" strokeWidth="2" />
        <circle cx="22" cy="26" r="13" fill="#141820" stroke="#cfa461" strokeWidth="1" />
        <circle cx="22" cy="26" r="3" fill={idx ? '#c97b49' : '#d8b46e'} />
      </g>)}

      {/* Warm brass wall sconces */}
      {[210, 990].map(x => <g key={x} transform={`translate(${x} 182)`}>
        <circle r="72" fill="url(#sconceGlow)" className="jazz-sconce-glow" />
        <path d="M-8 14h16l-3-22h-10Z" fill="#d9ad5b" stroke="#8b6628" strokeWidth="1.2" />
        <path d="M-2 14v18m-6 0h12" stroke="#8b6628" strokeWidth="2.5" strokeLinecap="round" />
      </g>)}

      {/* Overhead spotlight beams */}
      <g className="jazz-spotlights">
        <polygon points="415,28 245,495 505,495" fill="url(#jazzSpot)" />
        <polygon points="600,20 455,505 745,505" fill="url(#jazzSpot)" />
        <polygon points="795,28 690,515 940,515" fill="url(#jazzSpot)" />
      </g>

      {/* Hardwood stage & front step */}
      <path d="M195 492H1005L1085 548H115Z" fill="url(#jazzStage)" />
      <path d="M115 548H1085V562H115Z" fill="var(--jazz-stage-edge)" />
      <ellipse cx="600" cy="516" rx="345" ry="22" fill="#ffd995" opacity=".14" />

      {/* 1. Grand Piano & Seated Pianist (keyboard on LEFT, pianist seated LEFT facing RIGHT) */}
      <g transform="translate(388 498)">
        <ellipse cx="-14" cy="3" rx="112" ry="9" fill="#131922" opacity=".4" />
        {/* Bench behind pianist */}
        <path d="M-130-29h28v29h-4v-24h-20v24h-4Z" fill="#2c221b" stroke="#47372c" strokeWidth="1" />
        {/* Piano back legs & pedal lyre */}
        <path d="M-40-32v32M48-32v32" stroke="#141922" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M-64-32v30m6-30v30m-9 0h12" stroke="#9d7b47" strokeWidth="1.5" strokeLinecap="round" />
        {/* Pianist seated on bench, knees tucked cleanly beneath keybed */}
        <g transform="translate(-112 0)">
          <path d="M-6-32h18l16 4 6 28h-7l-4-22-18 1Z" fill="#171d27" />
          <path d="M25-2h11q2 0 2 2H23Z" fill="#0f141b" />
          <g className="jazz-pianist-body">
            <path d="M-8-31Q-6-58 2-68q8-4 14 4l4 29-22 4Z" fill="url(#jazzSuit)" />
            <path d="M4-67l2-7h7l-1 7Z" fill="#9c7e65" />
            <circle cx="9" cy="-78" r="8.5" fill="#9c7e65" />
            <path d="M1-80q4-9 14-5 3 2 2 6l-12-1Z" fill="#1d1a19" />
            <g className="jazz-piano-arm-l">
              <path d="M8-58q8 10 16 11l14-1" stroke="#1b2330" strokeWidth="5" strokeLinecap="round" fill="none" />
              <circle cx="39" cy="-48" r="3" fill="#9c7e65" />
            </g>
            <g className="jazz-piano-arm-r">
              <path d="M11-56q9 11 18 11l15-1" stroke="#222b3a" strokeWidth="5" strokeLinecap="round" fill="none" />
              <circle cx="45" cy="-46" r="3" fill="#9c7e65" />
            </g>
          </g>
        </g>
        {/* Grand Piano body */}
        <path d="M-86-45h48l8-11q44-4 88 12v14H-86Z" fill="#171d27" stroke="#39465a" strokeWidth="1.4" />
        <rect x="-86" y="-44" width="46" height="6" fill="#ede4cf" />
        <path d="M-84-44h42" stroke="#1b2029" strokeWidth="1.6" strokeDasharray="3 3" />
        <path d="M-38-56L34-103l38 14-30 34Z" fill="#1e2633" stroke="#4c5c73" strokeWidth="1.3" />
        <path d="M36-49l-3-51" stroke="#c89e5a" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M-78-30v31" stroke="#141922" strokeWidth="5.5" strokeLinecap="round" />
      </g>

      {/* 2. Drummer & Drum Kit (Drummer behind kit) */}
      <g transform="translate(556 486)">
        <ellipse cx="0" cy="3" rx="68" ry="8" fill="#131922" opacity=".38" />
        <path d="M0-28V0M-10 0l10-6 10 6" stroke="#4d5766" strokeWidth="2.5" strokeLinecap="round" />
        <ellipse cx="0" cy="-30" rx="14" ry="4" fill="#282320" />
        <g className="jazz-drummer-body">
          <path d="M-14-30l4-36q10-4 20 0l4 36Z" fill="url(#jazzSuit)" />
          <path d="M-4-66l1-7h6l1 7Z" fill="#8b6c55" />
          <circle cx="0" cy="-77" r="8.5" fill="#8b6c55" />
          <path d="M-8-79q6-9 16-2l-1 4-13-1Z" fill="#1b1817" />
          <g className="jazz-drum-arm-l">
            <path d="M-12-60q-12 6-14 17l12 6" stroke="#1e2736" strokeWidth="4.8" strokeLinecap="round" fill="none" />
            <path d="M-14-37l16-8" stroke="#e4c995" strokeWidth="1.6" strokeLinecap="round" />
          </g>
          <g className="jazz-drum-arm-r">
            <path d="M12-60q12 6 14 17l-12 6" stroke="#1e2736" strokeWidth="4.8" strokeLinecap="round" fill="none" />
            <path d="M14-37l-15-9" stroke="#e4c995" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        </g>

        <path d="M-58-62V0m-8 0 8-7 8 7M-40-72V0m-7 0 7-6 7 6M52-76V0m-8 0 8-7 8 7" stroke="#8592a6" strokeWidth="2" strokeLinecap="round" />
        <g className="jazz-cymbal jazz-cymbal-l">
          <ellipse cx="-58" cy="-62" rx="13" ry="2.8" fill="#d9b566" />
          <ellipse cx="-40" cy="-72" rx="19" ry="3.5" fill="#dfb968" transform="rotate(-11 -40 -72)" />
        </g>
        <g className="jazz-cymbal jazz-cymbal-r">
          <ellipse cx="52" cy="-76" rx="22" ry="4" fill="#dfb968" transform="rotate(10 52 -76)" />
        </g>

        <path d="M-30-26V0m-8 0 8-7 8 7" stroke="#7d899c" strokeWidth="2" strokeLinecap="round" />
        <rect x="-42" y="-36" width="24" height="10" rx="2" fill="#82462b" stroke="#c79e5d" strokeWidth="1.3" />
        <ellipse cx="-30" cy="-36" rx="12" ry="3" fill="#e6d9ba" />

        <path d="M24-22V0M46-22V0" stroke="#7d899c" strokeWidth="2" strokeLinecap="round" />
        <rect x="22" y="-34" width="26" height="22" rx="2" fill="#703b24" stroke="#b98f4f" strokeWidth="1.3" />
        <ellipse cx="35" cy="-34" rx="13" ry="3" fill="#e6d9ba" />

        <path d="M-8-46v-10h16v10" stroke="#9aa7ba" strokeWidth="2.2" fill="none" />
        <rect x="-24" y="-56" width="18" height="14" rx="2" fill="#743e25" stroke="#bd9252" strokeWidth="1.3" />
        <rect x="6" y="-56" width="18" height="14" rx="2" fill="#743e25" stroke="#bd9252" strokeWidth="1.3" />

        <path d="M-20-10l-7 10M20-10l7 10" stroke="#8592a6" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="0" cy="-24" r="24" fill="#1d2533" stroke="#cfa45c" strokeWidth="2.6" />
        <circle cx="0" cy="-24" r="19" fill="#dfd2b1" />
        <circle cx="7" cy="-19" r="3" fill="#232934" opacity=".6" />
      </g>

      {/* 3. Upright Bassist */}
      <g transform="translate(692 504)">
        <ellipse cx="4" cy="3" rx="38" ry="7" fill="#131922" opacity=".4" />
        <g className="jazz-bassist-body">
          <path d="M-18-46h16l7 46h-8l-4-26-5 26h-8Z" fill="#131923" />
          <path d="M-21-1h9q2 0 2 2h-11ZM-1-1h10q2 0 2 2H-1Z" fill="#0d1118" />
          <path d="M-20-88q10-4 19 4l3 40h-24Z" fill="url(#jazzSuit)" />
          <path d="M-12-88l1-7h6l1 7Z" fill="#8d7058" />
          <circle cx="-9" cy="-99" r="8.5" fill="#8d7058" />
          <path d="M-18-103q9-8 17 1l-3 3-13-1Z" fill="#231f1e" />
          <g className="jazz-bass-neck">
            <path d="M-8-82l19-12" stroke="#1b2331" strokeWidth="5" strokeLinecap="round" />
            <circle cx="12" cy="-95" r="3" fill="#8d7058" />
          </g>
        </g>
        <g transform="translate(15 -14) rotate(7)">
          <path d="M0-98v32c-11-3-18 6-12 16l2 7c-15 10-11 32 5 34 19 2 27-16 15-32l3-8c4-12-3-18-10-15v-34Z" fill="url(#bassWood)" stroke="#3b1e11" strokeWidth="1.2" />
          <path d="M-1-106h3v106h-3Z" fill="#261912" />
          <path d="M0-98v112" stroke="#e4cfa0" strokeWidth=".8" />
          <path d="M-5-27c-2 4 0 8 2 10m7-10c2 4 0 8-2 10" stroke="#2c160c" strokeWidth="1" fill="none" />
          <path d="M0 14v12" stroke="#9aa5b5" strokeWidth="1.6" />
        </g>
        <path d="M-2-78l11 16" stroke="#1b2331" strokeWidth="5" strokeLinecap="round" />
        <g className="jazz-bass-pluck">
          <path d="M9-62l15 9" stroke="#1f2837" strokeWidth="4.6" strokeLinecap="round" />
          <circle cx="25" cy="-52" r="3" fill="#8d7058" />
        </g>
      </g>

      {/* 4. Saxophonist */}
      <g transform="translate(814 512)">
        <ellipse cx="0" cy="3" rx="34" ry="6" fill="#131922" opacity=".4" />
        <path d="M-10-46h18l5 46h-8l-3-25-5 25h-8Z" fill="#121822" />
        <path d="M-12-1h10q2 0 2 2h-12ZM6-1h10q2 0 2 2H6Z" fill="#0b0f16" />
        <g className="jazz-sax-body">
          <path d="M-13-88q10-4 20 2l3 42H-15Z" fill="url(#jazzSuit)" />
          <path d="M-5-88l1-7h6l1 7Z" fill="#a28369" />
          <circle cx="-1" cy="-99" r="8.5" fill="#a28369" />
          <path d="M-15-104h27l-3-3-4-9h-13l-3 9Z" fill="#18202c" />
          <path d="M-10-107h16" stroke="#8b693c" strokeWidth="1.5" />
          <g className="jazz-sax-horn">
            <path d="M6-94l7 3v26q0 12 9 12t8-14l-5-2q2 10-4 10-4 0-4-8v-28l-10-3" fill="none" stroke="url(#brassSax)" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M25-65l12-4-2 10Z" fill="url(#brassSax)" />
          </g>
          <path d="M-4-77l17 10m-14 10 16 5" stroke="#1e2736" strokeWidth="4.8" strokeLinecap="round" fill="none" />
        </g>
      </g>

      {/* Foreground café floor seamlessly matching page ground + grounded wooden tables */}
      <rect y="562" width="1200" height="108" fill="var(--jazz-floor-fg)" />
      <path d="M0 562H1200" stroke="var(--jazz-stage-edge)" strokeWidth="2" opacity=".45" />
      {[210, 445, 760, 995].map((x, idx) => <g key={x} transform={`translate(${x} ${idx % 2 ? 598 : 588})`}>
        {/* Pedestal & base shadow */}
        <ellipse cx="0" cy="44" rx="22" ry="4.5" fill="#0d131b" opacity=".25" />
        <path d="M-20 44q20-5 40 0Z" fill="var(--jazz-table-base)" />
        <path d="M0 10v34" stroke="var(--jazz-table-base)" strokeWidth="5" />
        {/* Solid wooden tabletop with rim thickness */}
        <path d="M-54 0v5a54 12 0 0 0 108 0v-5Z" fill="var(--jazz-table-rim)" />
        <ellipse cx="0" cy="0" rx="54" ry="12" fill="var(--jazz-table-top)" stroke="#9b7b4e" strokeWidth="1" />
        {/* Saucer & warm glass votive candle */}
        <ellipse cx="0" cy="-1" rx="10" ry="2.6" fill="#6f583f" />
        <circle cx="0" cy="-14" r="24" fill="url(#sconceGlow)" className="jazz-candle-glow" />
        <rect x="-4.5" y="-13" width="9" height="11" rx="2" fill="#f3e6cb" opacity=".92" />
        <path d="M0-19q3 4 0 7-3-3 0-7Z" fill="#ffd978" />
      </g>)}

      {/* Subtle warm haze wisps & rising jazz notes when playing */}
      {active && <g className="jazz-haze" fill="none" stroke="#f5d594" strokeLinecap="round">
        <path className="jazz-wisp jazz-wisp-1" d="M475 430q-18-45 6-90t-8-85" strokeWidth="1.6" opacity=".16" />
        <path className="jazz-wisp jazz-wisp-2" d="M620 445q16-50-8-95t10-90" strokeWidth="1.4" opacity=".14" />
        <path className="jazz-wisp jazz-wisp-3" d="M740 435q-14-42 8-88t-6-82" strokeWidth="1.5" opacity=".15" />
      </g>}
      {active && <JazzFloatingNotes />}
    </g>
  </svg>;
}
