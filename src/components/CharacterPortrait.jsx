// High-definition Vector Character Portrait Renderer
// Summertime Saga style illustrated character busts with animated expressive states

export default function CharacterPortrait({
  character = 'echo',
  expression = 'neutral',
  size = 380,
  flip = false,
  glow = true,
  className = ''
}) {
  const isEcho = character === 'echo'
  const isDirector = character === 'director'
  const isPhantom = character === 'phantom'
  const isAgent = character === 'agent'
  const isCfo = character === 'cfo'
  const isNurse = character === 'nurse'
  const isStudent = character === 'student'

  return (
    <div
      className={`vn-character-bust ${className} ${isEcho ? 'bust-echo' : ''}`}
      style={{
        width: size,
        height: size * 1.25,
        transform: flip ? 'scaleX(-1)' : 'none',
        filter: glow
          ? isEcho
            ? 'drop-shadow(0 0 25px rgba(61,246,255,0.45))'
            : isPhantom
            ? 'drop-shadow(0 0 30px rgba(255,46,108,0.5))'
            : 'drop-shadow(0 15px 30px rgba(0,0,0,0.6))'
          : 'none'
      }}
    >
      <svg
        viewBox="0 0 400 500"
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
        className="character-svg"
      >
        <defs>
          {/* Cyber Gradients */}
          <linearGradient id="echoHolo" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3df6ff" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#7928ca" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#00f2fe" stopOpacity="0.9" />
          </linearGradient>

          <linearGradient id="echoHair" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#c2f9ff" />
            <stop offset="50%" stopColor="#3df6ff" />
            <stop offset="100%" stopColor="#1a5370" />
          </linearGradient>

          <linearGradient id="kovacsCoat" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#252c3c" />
            <stop offset="100%" stopColor="#111622" />
          </linearGradient>

          <linearGradient id="agentJacket" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e323b" />
            <stop offset="100%" stopColor="#0e171b" />
          </linearGradient>

          <linearGradient id="phantomHood" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#180b1e" />
            <stop offset="100%" stopColor="#0a030d" />
          </linearGradient>

          <linearGradient id="skinTone1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffe0bd" />
            <stop offset="100%" stopColor="#e8b88a" />
          </linearGradient>

          <linearGradient id="skinTone2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#dfa77b" />
            <stop offset="100%" stopColor="#ba8054" />
          </linearGradient>

          <linearGradient id="skinTone3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f7d0b5" />
            <stop offset="100%" stopColor="#d9a385" />
          </linearGradient>

          <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* ============================================================
            ECHO (AI Field Partner)
            ============================================================ */}
        {isEcho && (
          <g className="char-group echo-character">
            {/* Holographic Back Halo Rings */}
            <circle cx="200" cy="200" r="160" fill="none" stroke="#3df6ff" strokeWidth="2" strokeDasharray="12 8" opacity="0.45" />
            <circle cx="200" cy="200" r="140" fill="none" stroke="#7928ca" strokeWidth="1.5" strokeDasharray="6 14" opacity="0.35" />
            <circle cx="200" cy="200" r="120" fill="rgba(61,246,255,0.03)" stroke="#3df6ff" strokeWidth="1" opacity="0.3" />

            {/* Floating Data Glyphs */}
            <text x="330" y="140" fill="#3df6ff" fontSize="10" fontFamily="monospace" opacity="0.7">◈ AI.42</text>
            <text x="50" y="240" fill="#3df6ff" fontSize="9" fontFamily="monospace" opacity="0.6">0x8F9B</text>
            <text x="320" y="290" fill="#00ffcc" fontSize="9" fontFamily="monospace" opacity="0.65">ENCRYPT</text>

            {/* Shoulders & Cyber Body Suit */}
            <path d="M120 480 Q200 450 280 480 L310 500 L90 500 Z" fill="#0d1f2d" />
            <path d="M135 440 C135 380 150 350 200 350 C250 350 265 380 265 440 L280 500 L120 500 Z" fill="#132738" stroke="#3df6ff" strokeWidth="2" />
            {/* Glowing Collar / Suit Circuit Lines */}
            <path d="M160 380 L200 430 L240 380" fill="none" stroke="#3df6ff" strokeWidth="3" filter="url(#neonGlow)" />
            <circle cx="200" cy="430" r="6" fill="#3df6ff" filter="url(#neonGlow)" />
            <line x1="200" y1="436" x2="200" y2="480" stroke="#3df6ff" strokeWidth="2" />

            {/* Neck */}
            <path d="M185 300 L185 360 L215 360 L215 300 Z" fill="#b8e8f8" opacity="0.85" />
            <line x1="185" y1="330" x2="215" y2="330" stroke="#3df6ff" strokeWidth="1.5" opacity="0.7" />

            {/* Head Contour / Face */}
            <path d="M150 200 C150 140 250 140 250 200 C250 260 220 295 200 305 C180 295 150 260 150 200 Z" fill="#cbf2fe" opacity="0.95" />

            {/* Cyan Hair - Sleek Anime/Visual Novel Bangs */}
            <path d="M140 190 C130 140 160 90 200 85 C240 90 270 140 260 190 C255 160 230 140 200 145 C170 140 145 160 140 190 Z" fill="url(#echoHair)" />
            {/* Hair strands */}
            <path d="M145 170 C130 200 135 250 142 270 C146 250 148 210 155 185 Z" fill="#3df6ff" />
            <path d="M255 170 C270 200 265 250 258 270 C254 250 252 210 245 185 Z" fill="#3df6ff" />
            <path d="M185 145 Q200 195 210 170 Q225 150 230 145 Z" fill="#88f5ff" />

            {/* Cyber Visor Earpiece */}
            <rect x="138" y="195" width="8" height="24" rx="4" fill="#3df6ff" filter="url(#neonGlow)" />
            <rect x="254" y="195" width="8" height="24" rx="4" fill="#3df6ff" filter="url(#neonGlow)" />

            {/* Eyes & Expressions */}
            {expression === 'alert' || expression === 'warning' ? (
              // Alert / Shocked Wide Eyes
              <g>
                <circle cx="178" cy="210" r="11" fill="#0d2b3a" />
                <circle cx="178" cy="210" r="9" fill="#ff2e6c" filter="url(#neonGlow)" />
                <circle cx="176" cy="207" r="3" fill="#ffffff" />
                <circle cx="222" cy="210" r="11" fill="#0d2b3a" />
                <circle cx="222" cy="210" r="9" fill="#ff2e6c" filter="url(#neonGlow)" />
                <circle cx="220" cy="207" r="3" fill="#ffffff" />
                {/* Arched alarmed brows */}
                <path d="M165 192 Q178 185 190 193" stroke="#ff2e6c" strokeWidth="2.5" fill="none" />
                <path d="M210 193 Q222 185 235 192" stroke="#ff2e6c" strokeWidth="2.5" fill="none" />
                {/* O mouth */}
                <ellipse cx="200" cy="262" rx="6" ry="8" fill="#132738" stroke="#3df6ff" strokeWidth="1.5" />
              </g>
            ) : expression === 'proud' || expression === 'victory' ? (
              // Cheerful / Proud Smile
              <g>
                {/* Happy curved eyes */}
                <path d="M168 212 Q178 200 188 212" stroke="#005577" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                <path d="M212 212 Q222 200 232 212" stroke="#005577" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                {/* Confident smile */}
                <path d="M185 255 Q200 272 215 255" stroke="#005577" strokeWidth="3" fill="#ffffff" />
                {/* Cheerful blush */}
                <ellipse cx="165" cy="225" rx="10" ry="4" fill="#ff6ea7" opacity="0.6" />
                <ellipse cx="235" cy="225" rx="10" ry="4" fill="#ff6ea7" opacity="0.6" />
              </g>
            ) : expression === 'analyzing' ? (
              // Focused / Hologram Visor Mode
              <g>
                {/* Blue scanning eye */}
                <circle cx="178" cy="210" r="8" fill="#00f2fe" filter="url(#neonGlow)" />
                <circle cx="222" cy="210" r="8" fill="#00f2fe" filter="url(#neonGlow)" />
                <path d="M150 208 L250 208" stroke="#3df6ff" strokeWidth="2" opacity="0.85" filter="url(#neonGlow)" />
                {/* HUD data in front of eyes */}
                <rect x="155" y="196" width="90" height="24" rx="4" fill="rgba(61,246,255,0.25)" stroke="#3df6ff" strokeWidth="1.5" />
                <text x="162" y="212" fill="#ffffff" fontSize="9" fontFamily="monospace">ANALYZING...</text>
                {/* Concentrated mouth */}
                <line x1="192" y1="260" x2="208" y2="260" stroke="#005577" strokeWidth="2.5" />
              </g>
            ) : (
              // Neutral / Confident Default
              <g>
                <circle cx="178" cy="210" r="10" fill="#0d2b3a" />
                <circle cx="178" cy="210" r="7" fill="#3df6ff" />
                <circle cx="175" cy="207" r="2.5" fill="#ffffff" />
                <circle cx="222" cy="210" r="10" fill="#0d2b3a" />
                <circle cx="222" cy="210" r="7" fill="#3df6ff" />
                <circle cx="219" cy="207" r="2.5" fill="#ffffff" />
                {/* Eyelids / Lashes */}
                <path d="M166 203 Q178 198 190 204" stroke="#003e54" strokeWidth="2.5" fill="none" />
                <path d="M210 204 Q222 198 234 203" stroke="#003e54" strokeWidth="2.5" fill="none" />
                {/* Soft smile */}
                <path d="M190 258 Q200 268 210 258" stroke="#005577" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              </g>
            )}

            {/* Cute nose */}
            <circle cx="200" cy="236" r="1.8" fill="#3df6ff" opacity="0.8" />
          </g>
        )}

        {/* ============================================================
            DIRECTOR KOVACS (CCDU Chief)
            ============================================================ */}
        {isDirector && (
          <g className="char-group director-character">
            {/* Broad Shoulders & Trench Coat with High Collar */}
            <path d="M80 480 Q200 440 320 480 L340 500 L60 500 Z" fill="#151b27" />
            <path d="M110 390 C110 330 140 310 200 310 C260 310 290 330 290 390 L310 500 L90 500 Z" fill="url(#kovacsCoat)" stroke="#344359" strokeWidth="2.5" />
            
            {/* Coat Lapels & Golden/Cyan Trim */}
            <path d="M140 330 L180 430 L200 480 L220 430 L260 330" fill="#20293a" stroke="#ffb84d" strokeWidth="1.5" />
            <polygon points="120,330 150,380 135,390" fill="#2c384e" />
            <polygon points="280,330 250,380 265,390" fill="#2c384e" />

            {/* Tie / Shirt */}
            <polygon points="190,360 210,360 205,430 195,430" fill="#ffb84d" />
            {/* CCDU Commander Badge Pin */}
            <polygon points="150,400 160,390 170,400 160,410" fill="#ffb84d" filter="url(#neonGlow)" />
            <circle cx="160" cy="400" r="3" fill="#ffffff" />

            {/* Neck */}
            <rect x="180" y="270" width="40" height="60" fill="url(#skinTone2)" />

            {/* Chiseled Head & Jaw */}
            <path d="M145 160 C145 100 255 100 255 160 C255 230 235 285 200 295 C165 285 145 230 145 160 Z" fill="url(#skinTone2)" />

            {/* Graying Slicked-back Hair */}
            <path d="M140 160 C135 90 180 65 200 65 C220 65 265 90 260 160 C250 120 230 95 200 95 C170 95 150 120 140 160 Z" fill="#4d5563" />
            <path d="M142 140 C150 110 175 90 200 90" stroke="#8c97a8" strokeWidth="2.5" fill="none" />
            <path d="M258 140 C250 110 225 90 200 90" stroke="#8c97a8" strokeWidth="2.5" fill="none" />

            {/* Sideburns and Stubble */}
            <path d="M145 170 L150 210 L160 250" stroke="#333c4d" strokeWidth="3" fill="none" />
            <path d="M255 170 L250 210 L240 250" stroke="#333c4d" strokeWidth="3" fill="none" />

            {/* Left Eye: Cybernetic Optical Implant */}
            <circle cx="175" cy="185" r="14" fill="#141a24" stroke="#ffb84d" strokeWidth="2" />
            <circle cx="175" cy="185" r="9" fill="#0a0e14" />
            <circle cx="175" cy="185" r="6" fill="#ffb84d" filter="url(#neonGlow)" />
            <line x1="161" y1="185" x2="150" y2="185" stroke="#ffb84d" strokeWidth="2" />
            <line x1="175" y1="171" x2="175" y2="160" stroke="#ffb84d" strokeWidth="2" />

            {/* Right Eye: Human Eye */}
            <ellipse cx="225" cy="185" rx="10" ry="7" fill="#ffffff" />
            <circle cx="225" cy="185" r="5" fill="#3b2b1e" />
            <circle cx="223" cy="183" r="1.5" fill="#ffffff" />
            {/* Heavy Brow & Wrinkles */}
            <path d="M212 173 Q225 168 238 174" stroke="#2b3445" strokeWidth="3.5" fill="none" />
            <path d="M165 170 Q175 166 185 170" stroke="#2b3445" strokeWidth="3" fill="none" />
            <line x1="195" y1="172" x2="205" y2="172" stroke="#685646" strokeWidth="1.5" />

            {/* Strong Nose */}
            <polygon points="198,180 205,220 193,222" fill="#9e6d47" />

            {/* Mouth / Beard */}
            {expression === 'pleased' ? (
              <path d="M188 250 Q200 260 212 250" stroke="#2b3445" strokeWidth="3" fill="none" strokeLinecap="round" />
            ) : (
              <line x1="188" y1="250" x2="214" y2="250" stroke="#2b3445" strokeWidth="3" strokeLinecap="round" />
            )}
            <path d="M180 260 Q200 275 220 260" stroke="#4a3e36" strokeWidth="3" fill="none" opacity="0.6" />
          </g>
        )}

        {/* ============================================================
            PHANTOM (Mastermind of The Shoal)
            ============================================================ */}
        {isPhantom && (
          <g className="char-group phantom-character">
            {/* Ominous Glitch Aura */}
            <circle cx="200" cy="200" r="180" fill="rgba(255,46,108,0.06)" />
            <path d="M30 180 L370 180" stroke="#ff2e6c" strokeWidth="1" strokeDasharray="10 15" opacity="0.4" />
            <path d="M40 260 L360 260" stroke="#7928ca" strokeWidth="1.5" strokeDasharray="6 20" opacity="0.5" />

            {/* Large Hooded Coat */}
            <path d="M70 480 Q200 420 330 480 L350 500 L50 500 Z" fill="#08020b" />
            <path d="M100 370 C100 300 130 260 200 260 C270 260 300 300 300 370 L320 500 L80 500 Z" fill="url(#phantomHood)" stroke="#ff2e6c" strokeWidth="2" />

            {/* Giant Cowl / Hood */}
            <path d="M120 220 C110 80 290 80 280 220 C275 300 250 310 200 310 C150 310 125 300 120 220 Z" fill="#120517" stroke="#4a154b" strokeWidth="3" />
            {/* Inner Hood Darkness */}
            <path d="M135 210 C130 120 270 120 265 210 C260 270 240 280 200 280 C160 280 140 270 135 210 Z" fill="#040006" />

            {/* Cyber Visor / Digital Glitch Mask */}
            <rect x="155" y="175" width="90" height="46" rx="8" fill="#18041c" stroke="#ff2e6c" strokeWidth="2.5" filter="url(#neonGlow)" />

            {/* Glitch Eyes / Skull Display on Mask */}
            <g className="phantom-mask-display">
              <rect x="170" y="190" width="16" height="8" fill="#ff2e6c" filter="url(#neonGlow)" />
              <rect x="214" y="190" width="16" height="8" fill="#ff2e6c" filter="url(#neonGlow)" />
              <path d="M175 210 L185 210 L190 216 L210 216 L215 210 L225 210" stroke="#3df6ff" strokeWidth="2" fill="none" filter="url(#neonGlow)" />
            </g>

            {/* Sinister Static Lines */}
            <line x1="145" y1="160" x2="255" y2="160" stroke="#ff2e6c" strokeWidth="1" opacity="0.7" />
            <line x1="150" y1="235" x2="250" y2="235" stroke="#3df6ff" strokeWidth="1" opacity="0.6" />
            <text x="172" y="248" fill="#ff2e6c" fontSize="10" fontFamily="monospace" letterSpacing="3">DEEP_HOOK</text>
          </g>
        )}

        {/* ============================================================
            AGENT TYLER / PLAYER
            ============================================================ */}
        {isAgent && (
          <g className="char-group agent-character">
            {/* Tactical CCDU Jacket */}
            <path d="M90 480 Q200 440 310 480 L330 500 L70 500 Z" fill="#0b171c" />
            <path d="M120 380 C120 320 150 300 200 300 C250 300 280 320 280 380 L300 500 L100 500 Z" fill="url(#agentJacket)" stroke="#39ff88" strokeWidth="2" />
            
            {/* Tactical Straps & Collar */}
            <path d="M160 340 L180 430 L200 470 L220 430 L240 340" fill="#132328" stroke="#39ff88" strokeWidth="1.5" />
            <circle cx="165" cy="370" r="4" fill="#3df6ff" />
            <circle cx="235" cy="370" r="4" fill="#3df6ff" />

            {/* Neck */}
            <rect x="185" y="260" width="30" height="50" fill="url(#skinTone1)" />

            {/* Athletic Head Profile */}
            <path d="M150 160 C150 110 250 110 250 160 C250 230 230 275 200 285 C170 275 150 230 150 160 Z" fill="url(#skinTone1)" />

            {/* Modern Cyber Undercut Hair */}
            <path d="M142 160 C138 95 175 70 200 70 C235 70 262 95 258 160 C252 110 235 85 200 85 C165 85 148 110 142 160 Z" fill="#1f2937" />
            <path d="M150 85 Q200 60 230 100 Q190 80 150 85 Z" fill="#374151" />

            {/* Smart Cyber Earpiece */}
            <rect x="144" y="175" width="6" height="18" rx="3" fill="#39ff88" filter="url(#neonGlow)" />

            {/* Confident Eyes */}
            <ellipse cx="178" cy="185" rx="9" ry="6" fill="#ffffff" />
            <circle cx="178" cy="185" r="4" fill="#1e3a45" />
            <ellipse cx="222" cy="185" rx="9" ry="6" fill="#ffffff" />
            <circle cx="222" cy="185" r="4" fill="#1e3a45" />

            {/* Sharp Brows */}
            <path d="M168 174 Q180 170 190 176" stroke="#111827" strokeWidth="3" fill="none" />
            <path d="M210 176 Q220 170 232 174" stroke="#111827" strokeWidth="3" fill="none" />

            {/* Straight Nose & Smirk */}
            <polygon points="198,180 203,215 194,217" fill="#d9a385" />
            <path d="M192 245 Q200 252 208 245" stroke="#1f2937" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </g>
        )}

        {/* ============================================================
            CFO MARCUS REED (Target / Witness)
            ============================================================ */}
        {isCfo && (
          <g className="char-group cfo-character">
            {/* Corporate Suit & Disheveled Tie */}
            <path d="M100 390 C100 330 130 310 200 310 C270 310 300 330 300 390 L320 500 L80 500 Z" fill="#1e2233" stroke="#485570" strokeWidth="2" />
            <polygon points="180,340 220,340 205,440 195,440" fill="#c0392b" />
            <rect x="180" y="270" width="40" height="50" fill="url(#skinTone1)" />
            {/* Stressed Head */}
            <path d="M150 160 C150 100 250 100 250 160 C250 230 230 280 200 290 C170 280 150 230 150 160 Z" fill="url(#skinTone1)" />
            {/* Receding Hair */}
            <path d="M145 160 C140 110 165 85 200 85 C235 85 260 110 255 160 C245 125 230 115 200 115 C170 115 155 125 145 160 Z" fill="#5c4033" />
            {/* Wire Glasses */}
            <rect x="165" y="175" width="26" height="18" rx="4" fill="none" stroke="#d4af37" strokeWidth="2" />
            <rect x="209" y="175" width="26" height="18" rx="4" fill="none" stroke="#d4af37" strokeWidth="2" />
            <line x1="191" y1="184" x2="209" y2="184" stroke="#d4af37" strokeWidth="2" />
            {/* Worried Eyes & Sweat Drops */}
            <circle cx="178" cy="184" r="3" fill="#2c3e50" />
            <circle cx="222" cy="184" r="3" fill="#2c3e50" />
            <path d="M168 168 Q178 174 188 170" stroke="#333" strokeWidth="2" fill="none" />
            <path d="M212 170 Q222 174 232 168" stroke="#333" strokeWidth="2" fill="none" />
            <path d="M242 165 Q245 172 242 176" stroke="#3df6ff" strokeWidth="2" fill="none" />
            {/* Trembling mouth */}
            <path d="M192 248 Q200 242 208 248" stroke="#333" strokeWidth="2.5" fill="none" />
          </g>
        )}

        {/* ============================================================
            DR. CHERYL LIN (Hospital Systems Admin)
            ============================================================ */}
        {isNurse && (
          <g className="char-group nurse-character">
            {/* Medical Lab Coat over Cyan Scrubs */}
            <path d="M100 380 C100 320 130 300 200 300 C270 300 300 320 300 380 L320 500 L80 500 Z" fill="#f0f4f8" stroke="#78ffd6" strokeWidth="2" />
            <polygon points="180,340 220,340 210,450 190,450" fill="#00b4d8" />
            <rect x="185" y="260" width="30" height="50" fill="url(#skinTone3)" />
            <path d="M150 160 C150 100 250 100 250 160 C250 230 225 275 200 285 C175 275 150 230 150 160 Z" fill="url(#skinTone3)" />
            {/* Dark Hair Tied in Professional Ponytail */}
            <path d="M142 160 C138 90 180 70 200 70 C230 70 262 90 258 160 C250 110 230 85 200 85 C170 85 150 110 142 160 Z" fill="#1a1a24" />
            <circle cx="260" cy="180" r="14" fill="#1a1a24" />
            {/* Intelligent, Alert Eyes */}
            <ellipse cx="178" cy="180" rx="8" ry="6" fill="#ffffff" />
            <circle cx="178" cy="180" r="4" fill="#4a3728" />
            <ellipse cx="222" cy="180" rx="8" ry="6" fill="#ffffff" />
            <circle cx="222" cy="180" r="4" fill="#4a3728" />
            <path d="M192 240 Q200 248 208 240" stroke="#333" strokeWidth="2.5" fill="none" />
          </g>
        )}

        {/* ============================================================
            KIRAN PATEL (University Student / Lab Dev)
            ============================================================ */}
        {isStudent && (
          <g className="char-group student-character">
            {/* Hoodie with Headphones */}
            <path d="M100 380 C100 320 130 300 200 300 C270 300 300 320 300 380 L320 500 L80 500 Z" fill="#2d3748" stroke="#ff9a76" strokeWidth="2" />
            {/* Headphones around neck */}
            <path d="M160 330 C160 380 240 380 240 330" stroke="#e2e8f0" strokeWidth="8" fill="none" />
            <rect x="150" y="320" width="16" height="24" rx="4" fill="#ff9a76" />
            <rect x="234" y="320" width="16" height="24" rx="4" fill="#ff9a76" />
            {/* Head */}
            <rect x="185" y="260" width="30" height="50" fill="url(#skinTone2)" />
            <path d="M150 160 C150 100 250 100 250 160 C250 230 225 275 200 285 C175 275 150 230 150 160 Z" fill="url(#skinTone2)" />
            {/* Curly Dark Hair */}
            <path d="M140 150 C135 90 170 70 200 70 C235 70 265 90 260 150 C250 100 230 80 200 80 C170 80 150 100 140 150 Z" fill="#18181b" />
            <circle cx="160" cy="85" r="12" fill="#18181b" />
            <circle cx="200" cy="75" r="14" fill="#18181b" />
            <circle cx="240" cy="85" r="12" fill="#18181b" />
            {/* Expressive Eyes */}
            <ellipse cx="178" cy="182" rx="8" ry="6" fill="#ffffff" />
            <circle cx="178" cy="182" r="4" fill="#2d1d11" />
            <ellipse cx="222" cy="182" rx="8" ry="6" fill="#ffffff" />
            <circle cx="222" cy="182" r="4" fill="#2d1d11" />
            <path d="M192 245 Q200 252 208 245" stroke="#18181b" strokeWidth="2.5" fill="none" />
          </g>
        )}
      </svg>
    </div>
  )
}
