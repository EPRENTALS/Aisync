import React from 'react';

interface LogoProps {
  className?: string;
  size?: number | string;
  showText?: boolean;
  showEmblem?: boolean;
  variant?: 'full' | 'emblem' | 'horizontal';
  theme?: 'dark' | 'light' | 'white';
}

export default function Logo({
  className = '',
  size = 48,
  showText = true,
  showEmblem = true,
  variant = 'horizontal',
  theme = 'dark',
}: LogoProps) {
  const navyColor = theme === 'white' ? '#FFFFFF' : '#0F294A';
  const textColor = theme === 'white' ? 'text-white' : 'text-[#0F294A]';
  const scriptColor = theme === 'white' ? 'text-white' : 'text-[#0F294A]';
  const subtextColor = theme === 'white' ? 'text-white/80' : 'text-[#0F294A]';
  const badgeBg = theme === 'white' ? 'bg-white/20 text-white' : 'bg-[#0F294A]/10 text-[#0F294A]';

  // Precision vector SVG matching the official "EVENT Party RENTALS" circular logo mark
  const Emblem = ({ svgSize = size }: { svgSize?: number | string }) => (
    <svg
      width={svgSize}
      height={svgSize}
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 transition-transform duration-300 group-hover:scale-105"
      aria-label="EP Event & Party Rentals Ltd Logo"
    >
      {/* Top Circular Arc */}
      <path
        d="M 46 162 A 160 160 0 1 1 354 162"
        stroke={navyColor}
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />

      {/* Bottom Circular Arc */}
      <path
        d="M 128 342 A 160 160 0 0 0 326 278"
        stroke={navyColor}
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />

      {/* "EVENT" in bold serif font */}
      <text
        x="32"
        y="214"
        fill={navyColor}
        fontFamily="'Cinzel', 'Playfair Display', Georgia, serif"
        fontSize="52"
        fontWeight="900"
        letterSpacing="1"
      >
        EVENT
      </text>

      {/* "Party" in flowing cursive script font */}
      <text
        x="214"
        y="218"
        fill={navyColor}
        fontFamily="'Satisfy', 'Brush Script MT', cursive"
        fontSize="82"
        fontWeight="700"
      >
        Party
      </text>

      {/* Left 4-Point Star */}
      <path
        d="M 42 250 Q 50 250 50 242 Q 50 250 58 250 Q 50 250 50 258 Q 50 250 42 250 Z"
        fill={navyColor}
      />

      {/* "RENTALS" in bold tracking sans-serif */}
      <text
        x="68"
        y="268"
        fill={navyColor}
        fontFamily="'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif"
        fontSize="44"
        fontWeight="900"
        letterSpacing="6.5"
      >
        RENTALS
      </text>

      {/* Right 4-Point Star */}
      <path
        d="M 342 250 Q 350 250 350 242 Q 350 250 358 250 Q 350 250 350 258 Q 350 250 342 250 Z"
        fill={navyColor}
      />

      {/* Upper Swoosh Arc */}
      <path
        d="M 76 308 L 96 300 C 175 278 255 280 326 284 C 250 289 170 295 76 308 Z"
        fill={navyColor}
      />

      {/* Lower Swoosh Arc */}
      <path
        d="M 102 338 L 120 329 C 182 304 242 301 298 296 C 240 307 180 316 102 338 Z"
        fill={navyColor}
      />

      {/* Canadian Maple Leaf */}
      <path
        d="M 200 310 L 203.5 316 L 209 314.5 L 207 320.5 L 212 321.5 L 208.5 325.5 L 211 328.5 L 205 328.5 L 204.5 334 L 202 331 L 202 342 L 198 342 L 198 331 L 195.5 334 L 195 328.5 L 189 328.5 L 191.5 325.5 L 188 321.5 L 193 321.5 L 191 314.5 L 196.5 316 Z"
        fill={navyColor}
      />

      {/* Star to the right of Maple Leaf */}
      <path
        d="M 238 322 Q 244 322 244 316 Q 244 322 250 322 Q 244 322 244 328 Q 244 322 238 322 Z"
        fill={navyColor}
      />
    </svg>
  );

  if (variant === 'emblem') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <Emblem />
      </div>
    );
  }

  if (variant === 'full') {
    return (
      <div className={`inline-flex flex-col items-center text-center gap-2 ${className}`}>
        <Emblem svgSize={size} />
        {showText && (
          <div className="flex flex-col items-center text-center">
            <div className="flex items-baseline justify-center gap-1.5">
              <span className={`text-2xl font-black tracking-tight font-display ${textColor}`}>
                EP EVENT
              </span>
              <span className={`text-3xl font-script ${scriptColor}`}>
                Party
              </span>
            </div>
            <div className="flex items-center justify-center gap-1.5 mt-0.5">
              <span className="text-[9px] text-[#0F294A]/70 font-mono">✦</span>
              <span className={`text-xs font-black tracking-[0.25em] uppercase font-sans ${subtextColor}`}>
                RENTALS
              </span>
              <span className="text-[9px] text-[#0F294A]/70 font-mono">✦</span>
              <span className={`ml-1 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider font-mono ${badgeBg}`}>
                LTD
              </span>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Horizontal variant (Emblem + Typography Lockup for Header / Navigation)
  return (
    <div className={`inline-flex items-center gap-3 group select-none ${className}`}>
      {showEmblem && <Emblem svgSize={size} />}
      
      {showText && (
        <div className="flex flex-col text-left leading-tight">
          {/* Main Title Row: "EP EVENT Party" */}
          <div className="flex items-baseline gap-1.5 flex-nowrap">
            <span className={`text-lg sm:text-2xl font-black tracking-tight font-display ${textColor}`}>
              EP EVENT
            </span>
            <span className={`text-2xl sm:text-3xl font-script ${scriptColor} translate-y-0.5`}>
              Party
            </span>
          </div>

          {/* Sub-Title Row: "✦ RENTALS ✦  LTD • ONTARIO" */}
          <div className="flex items-center gap-1.5 mt-0.5 flex-nowrap">
            <span className="text-[10px] text-amber-600/80 font-mono">✦</span>
            <span className={`text-[11px] sm:text-xs font-black tracking-[0.25em] uppercase font-sans ${subtextColor}`}>
              RENTALS
            </span>
            <span className="text-[10px] text-amber-600/80 font-mono">✦</span>
            <span className={`ml-1 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider font-mono ${badgeBg}`}>
              LTD • ONTARIO
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
