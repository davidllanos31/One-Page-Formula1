/**
 * Geometría SVG del monoplaza, pieza a pieza.
 * Cada clave devuelve el dibujo de una pieza en coordenadas absolutas del viewBox.
 */

const CARBON = 'url(#gCarbon)'
const DARK = 'url(#gDark)'
const METAL = 'url(#gMetal)'
const RUBBER = 'url(#gRubber)'
const RED = '#e10600'

export const CAR_VIEWBOX = '-520 -250 2400 1350'

export const SHAPES = {
  'front-wing': (
    <>
      <path d="M56 452 C 120 447, 190 441, 252 434 L 256 452 C 190 459, 120 464, 58 468 Z" fill={CARBON} />
      <path d="M72 434 C 128 430, 190 424, 246 419 L 250 431 C 190 437, 128 442, 74 446 Z" fill={RED} />
      <path d="M96 418 C 148 414, 198 410, 242 406 L 245 415 C 198 419, 148 423, 98 427 Z" fill={CARBON} />
      <path d="M118 404 C 160 401, 200 398, 238 396 L 240 403 C 200 405, 160 408, 120 411 Z" fill="#2a2f38" />
      <path d="M236 392 L 268 390 L 274 470 L 240 470 Z" fill={DARK} />
      <path d="M240 398 L 266 396 L 267 408 L 241 410 Z" fill={RED} opacity="0.85" />
      <rect x="86" y="462" width="118" height="7" rx="3" fill="#2a2f38" />
    </>
  ),

  nose: (
    <>
      <path
        d="M64 452 C 118 441, 186 427, 264 412 C 310 403, 348 398, 382 396 L 386 442 C 340 447, 280 452, 200 457 L 68 462 Z"
        fill={CARBON}
      />
      <path d="M70 447 C 130 437, 210 421, 300 407 L 302 417 C 212 431, 132 447, 74 456 Z" fill={RED} opacity="0.9" />
      <path d="M330 398 L 384 396 L 386 424 L 332 426 Z" fill="#1c2027" />
      <circle cx="108" cy="452" r="4" fill="#4b525d" />
    </>
  ),

  'front-susp': (
    <>
      <path d="M296 378 L 392 368 L 394 378 L 298 388 Z" fill={METAL} />
      <path d="M298 398 L 392 404 L 391 414 L 297 408 Z" fill={METAL} />
      <path d="M312 384 L 384 356 L 388 364 L 316 392 Z" fill="#3b424d" />
      <circle cx="300" cy="392" r="13" fill="#565e6a" />
      <circle cx="300" cy="392" r="6" fill="#0c0e12" />
    </>
  ),

  'front-wheel': (
    <>
      <circle cx="300" cy="392" r="78" fill={RUBBER} />
      <circle cx="300" cy="392" r="78" fill="none" stroke="#000" strokeWidth="2" opacity="0.6" />
      <circle cx="300" cy="392" r="56" fill="#15181e" />
      <circle cx="300" cy="392" r="52" fill="none" stroke={RED} strokeWidth="2" opacity="0.6" />
      <circle cx="300" cy="392" r="44" fill="#20242c" />
      {[0, 45, 90, 135].map((a) => (
        <rect
          key={a}
          x="298"
          y="348"
          width="4"
          height="88"
          fill="#0e1015"
          transform={`rotate(${a} 300 392)`}
        />
      ))}
      <circle cx="300" cy="392" r="12" fill="#5b636f" />
      <circle cx="300" cy="392" r="5" fill="#0a0c10" />
      <path d="M300 314 a78 78 0 0 1 60 28" fill="none" stroke="#5a6270" strokeWidth="3" opacity="0.5" />
    </>
  ),

  tub: (
    <>
      <path
        d="M370 396 C 372 368, 400 352, 448 346 L 560 340 L 600 352 L 706 350 C 736 352, 748 366, 748 392
           L 748 442 C 748 452, 738 458, 720 458 L 396 458 C 378 458, 370 450, 370 438 Z"
        fill={CARBON}
      />
      <path d="M560 340 L 600 352 L 706 350 L 700 362 L 566 360 Z" fill="#05070a" />
      <path d="M382 400 L 744 400 L 744 410 L 382 410 Z" fill={RED} opacity="0.55" />
      <path d="M404 352 L 470 348 L 468 358 L 402 362 Z" fill="#242932" />
      <text x="396" y="440" fontSize="20" fontFamily="Chakra Petch, monospace" fill="#3d434e" letterSpacing="3">
        MONOCOQUE
      </text>
    </>
  ),

  steering: (
    <>
      <rect x="574" y="342" width="48" height="30" rx="6" fill="#1a1e25" />
      <rect x="580" y="348" width="36" height="14" rx="3" fill="#0a2f38" />
      <rect x="580" y="348" width="36" height="14" rx="3" fill="none" stroke="#00e0ff" strokeWidth="1" opacity="0.7" />
      <circle cx="584" cy="367" r="3" fill={RED} />
      <circle cx="596" cy="367" r="3" fill="#d7ff3a" />
      <circle cx="608" cy="367" r="3" fill="#00e0ff" />
      <rect x="568" y="346" width="8" height="22" rx="3" fill="#2b313a" />
      <rect x="620" y="346" width="8" height="22" rx="3" fill="#2b313a" />
    </>
  ),

  driver: (
    <>
      <path d="M624 348 C 622 320, 640 306, 662 308 C 682 310, 692 326, 688 348 Z" fill="#e8ecf2" />
      <path d="M626 336 C 640 326, 664 322, 684 328 L 686 340 L 626 344 Z" fill="#0b0d11" />
      <path d="M628 336 C 642 328, 662 325, 682 330" fill="none" stroke="#00e0ff" strokeWidth="2" opacity="0.6" />
      <path d="M638 310 L 668 308 L 666 316 L 640 318 Z" fill={RED} />
    </>
  ),

  halo: (
    <>
      <path
        d="M714 352 C 712 314, 686 296, 640 296 C 606 296, 582 306, 566 320"
        fill="none"
        stroke="#4a515c"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <path
        d="M714 352 C 712 314, 686 296, 640 296 C 606 296, 582 306, 566 320"
        fill="none"
        stroke="#6d7684"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path d="M562 318 L 574 318 L 572 352 L 560 352 Z" fill="#4a515c" />
    </>
  ),

  mirror: (
    <>
      <rect x="692" y="322" width="28" height="16" rx="4" fill="#1c2027" />
      <rect x="695" y="325" width="22" height="10" rx="2" fill="#8f98a6" />
      <path d="M700 338 L 712 338 L 708 352 L 702 352 Z" fill="#242932" />
    </>
  ),

  sidepod: (
    <>
      <path
        d="M596 380 C 640 372, 720 370, 800 376 C 856 380, 880 392, 878 412 L 872 450 C 872 456, 862 460, 848 460
           L 606 460 C 594 460, 588 452, 590 442 Z"
        fill={CARBON}
      />
      <path d="M596 384 L 616 380 L 620 440 L 596 440 Z" fill="#04060a" />
      <path d="M600 388 L 614 385 L 617 436 L 600 436 Z" fill="#0d1218" />
      <path d="M640 384 C 720 378, 800 382, 866 398 L 862 412 C 796 396, 718 392, 640 396 Z" fill={RED} opacity="0.5" />
      <path d="M700 446 L 850 442 L 848 452 L 700 456 Z" fill="#1a1e24" />
    </>
  ),

  radiator: (
    <>
      <rect x="622" y="386" width="156" height="60" rx="6" fill="#191d24" />
      {Array.from({ length: 13 }).map((_, i) => (
        <rect key={i} x={628 + i * 11.5} y="392" width="5" height="48" rx="2" fill="#39414c" />
      ))}
      <rect x="622" y="386" width="156" height="60" rx="6" fill="none" stroke={RED} strokeWidth="2" opacity="0.55" />
      <rect x="612" y="398" width="12" height="36" rx="3" fill="#2b313a" />
      <rect x="776" y="398" width="12" height="36" rx="3" fill="#2b313a" />
    </>
  ),

  airbox: (
    <>
      <path d="M734 350 C 734 316, 748 300, 772 298 C 796 296, 806 310, 804 332 L 800 352 Z" fill={CARBON} />
      <path d="M742 348 C 742 320, 752 308, 770 306 C 786 305, 794 314, 793 330" fill="#04060a" />
      <path d="M756 306 C 774 302, 790 308, 796 320" fill="none" stroke={RED} strokeWidth="3" opacity="0.8" />
    </>
  ),

  cover: (
    <>
      <path
        d="M756 352 C 812 348, 880 350, 940 362 C 986 372, 1004 384, 1006 400 L 1006 412
           C 972 404, 916 396, 852 394 L 758 394 Z"
        fill={CARBON}
      />
      <path d="M860 352 C 916 356, 968 368, 1004 382 L 1006 348 C 970 344, 912 344, 860 348 Z" fill="#171b21" />
      <path d="M800 358 C 870 356, 940 368, 998 388 L 996 396 C 938 378, 868 366, 800 366 Z" fill={RED} opacity="0.45" />
    </>
  ),

  'power-unit': (
    <>
      <path d="M792 356 L 924 356 L 936 400 L 924 438 L 796 438 L 784 400 Z" fill={METAL} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={800 + i * 40} y="344" width="26" height="26" rx="4" fill="#5d6673" transform={`rotate(-14 ${813 + i * 40} 357)`} />
          <rect x={806 + i * 40} y="424" width="26" height="26" rx="4" fill="#5d6673" transform={`rotate(-14 ${819 + i * 40} 437)`} />
        </g>
      ))}
      <circle cx="932" cy="382" r="24" fill="#3a414c" />
      <circle cx="932" cy="382" r="15" fill="#12151b" />
      {[0, 60, 120].map((a) => (
        <rect key={a} x="930" y="360" width="4" height="44" fill="#4d5561" transform={`rotate(${a} 932 382)`} />
      ))}
      <rect x="800" y="386" width="120" height="10" rx="4" fill={RED} opacity="0.7" />
      <text x="812" y="418" fontSize="18" fontFamily="Chakra Petch, monospace" fill="#0d1015" letterSpacing="2">
        V6 · 1.6 T
      </text>
    </>
  ),

  battery: (
    <>
      <rect x="704" y="400" width="112" height="48" rx="6" fill="#1b2028" />
      {Array.from({ length: 4 }).map((_, i) => (
        <rect key={i} x={712 + i * 26} y="408" width="18" height="32" rx="3" fill="#2f3742" />
      ))}
      <rect x="704" y="400" width="112" height="48" rx="6" fill="none" stroke="#d7ff3a" strokeWidth="2" opacity="0.5" />
      <path d="M756 410 L 748 426 L 758 426 L 750 440" fill="none" stroke="#d7ff3a" strokeWidth="3" />
    </>
  ),

  gearbox: (
    <>
      <path d="M928 364 L 1002 372 L 1010 400 L 1000 428 L 928 434 Z" fill={METAL} />
      <path d="M1002 376 L 1022 384 L 1024 412 L 1002 422 Z" fill="#3d444f" />
      {Array.from({ length: 5 }).map((_, i) => (
        <rect key={i} x={938 + i * 13} y="378" width="6" height="42" rx="2" fill="#2b313a" />
      ))}
      <circle cx="1006" cy="399" r="9" fill="#12151b" />
    </>
  ),

  'rear-susp': (
    <>
      <path d="M1014 370 L 1082 380 L 1080 390 L 1012 380 Z" fill={METAL} />
      <path d="M1014 404 L 1082 396 L 1084 406 L 1016 414 Z" fill={METAL} />
      <path d="M1020 376 L 1076 356 L 1080 364 L 1024 384 Z" fill="#3b424d" />
      <circle cx="1075" cy="392" r="13" fill="#565e6a" />
      <circle cx="1075" cy="392" r="6" fill="#0c0e12" />
    </>
  ),

  'rear-wheel': (
    <>
      <circle cx="1075" cy="392" r="78" fill={RUBBER} />
      <circle cx="1075" cy="392" r="78" fill="none" stroke="#000" strokeWidth="2" opacity="0.6" />
      <circle cx="1075" cy="392" r="56" fill="#15181e" />
      <circle cx="1075" cy="392" r="52" fill="none" stroke="#d7ff3a" strokeWidth="2" opacity="0.45" />
      <circle cx="1075" cy="392" r="44" fill="#20242c" />
      {[20, 65, 110, 155].map((a) => (
        <rect key={a} x="1073" y="348" width="4" height="88" fill="#0e1015" transform={`rotate(${a} 1075 392)`} />
      ))}
      <circle cx="1075" cy="392" r="12" fill="#5b636f" />
      <circle cx="1075" cy="392" r="5" fill="#0a0c10" />
      <path d="M1075 314 a78 78 0 0 1 62 30" fill="none" stroke="#5a6270" strokeWidth="3" opacity="0.5" />
    </>
  ),

  floor: (
    <>
      <path d="M382 452 L 1108 452 L 1180 448 L 1206 404 L 1240 404 L 1236 470 L 384 472 Z" fill={DARK} />
      <path d="M400 456 L 1100 456 L 1096 466 L 400 468 Z" fill="#1e2229" />
      <path d="M1180 448 L 1206 404 L 1240 404 L 1236 468 L 1176 468 Z" fill="#14181e" />
      {Array.from({ length: 6 }).map((_, i) => (
        <rect key={i} x={1184 + i * 9} y="410" width="4" height="56" rx="2" fill="#2c333d" />
      ))}
      <path d="M560 448 C 700 442, 900 442, 1080 448" fill="none" stroke={RED} strokeWidth="3" opacity="0.5" />
    </>
  ),

  'rear-wing': (
    <>
      <path d="M1180 268 L 1352 262 L 1354 286 L 1182 292 Z" fill={CARBON} />
      <path d="M1188 300 L 1348 294 L 1350 312 L 1190 318 Z" fill={RED} />
      <path d="M1340 254 L 1372 252 L 1376 356 L 1344 358 Z" fill={DARK} />
      <path d="M1348 262 L 1370 260 L 1371 292 L 1349 294 Z" fill="#20242c" />
      <path d="M1216 292 L 1236 292 L 1230 372 L 1210 372 Z" fill="#22272f" />
      <path d="M1198 356 L 1338 350 L 1340 368 L 1200 374 Z" fill="#1b1f26" />
    </>
  ),
}

export function CarDefs() {
  return (
    <defs>
      <linearGradient id="gCarbon" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2b313b" />
        <stop offset="45%" stopColor="#181c23" />
        <stop offset="100%" stopColor="#0d1015" />
      </linearGradient>
      <linearGradient id="gDark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1a1e25" />
        <stop offset="100%" stopColor="#080a0e" />
      </linearGradient>
      <linearGradient id="gMetal" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#8d97a5" />
        <stop offset="40%" stopColor="#5b636f" />
        <stop offset="100%" stopColor="#31373f" />
      </linearGradient>
      <radialGradient id="gRubber" cx="0.4" cy="0.35" r="0.8">
        <stop offset="0%" stopColor="#3a3f47" />
        <stop offset="60%" stopColor="#1d2026" />
        <stop offset="100%" stopColor="#0a0b0e" />
      </radialGradient>
      <filter id="fGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="10" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
  )
}
