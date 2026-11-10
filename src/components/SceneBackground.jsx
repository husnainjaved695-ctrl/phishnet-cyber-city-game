// High-Definition Illustrated Location Backgrounds
// Point-and-Click visual novel environments for Cyber City

export default function SceneBackground({
  location = 'ccdu_hub', // ccdu_hub | city_map | forensics_lab | corporate_tower | university | hospital | dark_alley
  time = 'night',
  threatLevel = 'MEDIUM',
  children
}) {
  return (
    <div className={`scene-bg-container scene-${location}`}>
      <svg
        viewBox="0 0 1920 1080"
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        className="scene-bg-svg"
      >
        <defs>
          <linearGradient id="skyNight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#04060f" />
            <stop offset="60%" stopColor="#0b1328" />
            <stop offset="100%" stopColor="#18233c" />
          </linearGradient>

          <linearGradient id="skySunset" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1a0b2e" />
            <stop offset="50%" stopColor="#48184c" />
            <stop offset="85%" stopColor="#b83b5e" />
            <stop offset="100%" stopColor="#f08a5d" />
          </linearGradient>

          <linearGradient id="cyberSkylineGlow" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#3df6ff" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#3df6ff" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="roomFloor" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0e1626" />
            <stop offset="100%" stopColor="#060911" />
          </linearGradient>

          <linearGradient id="glassWall" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1a2b48" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#0f192b" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#0a101b" stopOpacity="0.9" />
          </linearGradient>

          <linearGradient id="holoTableBeam" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#3df6ff" stopOpacity="0.6" />
            <stop offset="70%" stopColor="#3df6ff" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#3df6ff" stopOpacity="0" />
          </linearGradient>

          <pattern id="dotGrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="1.5" fill="#3df6ff" fillOpacity="0.18" />
          </pattern>

          <pattern id="floorHex" width="60" height="60" patternUnits="userSpaceOnUse">
            <polygon points="30,0 60,17 60,52 30,69 0,52 0,17" fill="none" stroke="#162238" strokeWidth="1" />
          </pattern>
        </defs>

        {/* ============================================================
            CCDU COMMAND CENTER / OPERATIONS HUB
            ============================================================ */}
        {location === 'ccdu_hub' && (
          <g className="bg-ccdu-hub">
            {/* Sky outside panoramic glass */}
            <rect width="1920" height="750" fill="url(#skyNight)" />

            {/* Distant Cyber City Skyline */}
            {/* Far buildings */}
            <g fill="#09101f" opacity="0.8">
              <rect x="80" y="220" width="120" height="530" />
              <rect x="230" y="160" width="160" height="590" />
              <polygon points="310,90 280,160 340,160" fill="#0d172c" />
              <rect x="420" y="280" width="100" height="470" />
              <rect x="550" y="180" width="180" height="570" />
              <rect x="760" y="240" width="140" height="510" />
              <rect x="930" y="140" width="220" height="610" />
              <polygon points="1040,60 1000,140 1080,140" fill="#0d172c" />
              <rect x="1180" y="210" width="150" height="540" />
              <rect x="1360" y="170" width="190" height="580" />
              <rect x="1580" y="260" width="130" height="490" />
              <rect x="1740" y="190" width="160" height="560" />
            </g>

            {/* Neon Building Windows & Antennas */}
            <g fill="#3df6ff" opacity="0.35">
              <rect x="250" y="200" width="6" height="6" />
              <rect x="270" y="200" width="6" height="6" />
              <rect x="250" y="230" width="6" height="6" />
              <rect x="270" y="230" width="6" height="6" />
              <rect x="580" y="240" width="8" height="8" />
              <rect x="610" y="240" width="8" height="8" />
              <rect x="960" y="180" width="8" height="8" />
              <rect x="990" y="180" width="8" height="8" />
              <rect x="1020" y="180" width="8" height="8" />
              <circle cx="310" cy="85" r="3" fill="#ff2e6c" />
              <circle cx="1040" cy="55" r="3" fill="#ff2e6c" />
            </g>

            {/* Neon Skyline Fog */}
            <rect y="400" width="1920" height="350" fill="url(#cyberSkylineGlow)" />

            {/* Flying Police Hovercrafts */}
            <g opacity="0.75">
              <polygon points="450,220 490,224 480,228 440,225" fill="#3df6ff" />
              <line x1="420" y1="223" x2="450" y2="222" stroke="#3df6ff" strokeWidth="1.5" strokeOpacity="0.5" />
              <polygon points="1250,280 1300,285 1290,290 1240,285" fill="#ff2e6c" />
              <line x1="1200" y1="282" x2="1250" y2="282" stroke="#ff2e6c" strokeWidth="1.5" strokeOpacity="0.5" />
            </g>

            {/* Massive Panoramic Window Frame */}
            <rect y="700" width="1920" height="50" fill="#121a2c" stroke="#1d2a44" strokeWidth="3" />
            <line x1="480" y1="0" x2="480" y2="700" stroke="#172236" strokeWidth="12" />
            <line x1="960" y1="0" x2="960" y2="700" stroke="#172236" strokeWidth="16" />
            <line x1="1440" y1="0" x2="1440" y2="700" stroke="#172236" strokeWidth="12" />

            {/* CCDU Command Floor */}
            <rect y="740" width="1920" height="340" fill="url(#roomFloor)" />
            <rect y="740" width="1920" height="340" fill="url(#floorHex)" opacity="0.6" />

            {/* Central Holographic Tactical Projector Table */}
            <polygon points="680,820 1240,820 1340,980 580,980" fill="#0d1727" stroke="#3df6ff" strokeWidth="3" />
            <polygon points="720,840 1200,840 1280,960 640,960" fill="#080f1b" stroke="#1a5370" strokeWidth="1" />
            
            {/* Holographic Projection Beam */}
            <polygon points="760,830 1160,830 1300,520 620,520" fill="url(#holoTableBeam)" />

            {/* 3D Holo-Globe / City Wireframe floating above table */}
            <circle cx="960" cy="640" r="110" fill="none" stroke="#3df6ff" strokeWidth="2" strokeDasharray="10 6" opacity="0.8" />
            <ellipse cx="960" cy="640" rx="110" ry="40" fill="none" stroke="#3df6ff" strokeWidth="1.5" opacity="0.7" />
            <ellipse cx="960" cy="640" rx="40" ry="110" fill="none" stroke="#3df6ff" strokeWidth="1.5" opacity="0.7" />
            {/* City threat beacons */}
            <circle cx="920" cy="620" r="6" fill="#ff2e6c" />
            <circle cx="980" cy="650" r="5" fill="#39ff88" />
            <circle cx="1020" cy="610" r="6" fill="#ffb84d" />
            <text x="960" y="730" fill="#3df6ff" fontSize="16" fontFamily="monospace" textAnchor="middle" letterSpacing="4">◈ CYBER CITY DEFENSE GRID ◈</text>

            {/* Wall Tactical Monitors (Left & Right) */}
            {/* Left Screen: Threat Telemetry */}
            <rect x="60" y="380" width="360" height="260" rx="12" fill="#080e1b" stroke="#3df6ff" strokeWidth="3" />
            <rect x="80" y="400" width="320" height="30" fill="#0f1f33" />
            <text x="100" y="420" fill="#3df6ff" fontSize="13" fontFamily="monospace" fontWeight="bold">ACTIVE INTRUSIONS: 37</text>
            <path d="M90 480 L130 510 L180 460 L240 520 L300 450 L380 490" fill="none" stroke="#ff2e6c" strokeWidth="3" />
            <text x="90" y="560" fill="#5a7090" fontSize="11" fontFamily="monospace">DEEP HOOK SIG: DETECTED</text>
            <text x="90" y="585" fill="#5a7090" fontSize="11" fontFamily="monospace">SECTOR 12: ELEVATED RISK</text>

            {/* Right Screen: Global Interpol Threat Map */}
            <rect x="1500" y="380" width="360" height="260" rx="12" fill="#080e1b" stroke="#ffb84d" strokeWidth="3" />
            <rect x="1520" y="400" width="320" height="30" fill="#261b0c" />
            <text x="1540" y="420" fill="#ffb84d" fontSize="13" fontFamily="monospace" fontWeight="bold">CCDU DEFENSE PROTOCOL</text>
            <circle cx="1600" cy="490" r="28" fill="none" stroke="#39ff88" strokeWidth="4" />
            <text x="1600" y="495" fill="#39ff88" fontSize="12" fontFamily="monospace" textAnchor="middle">98%</text>
            <text x="1650" y="485" fill="#c9d6ec" fontSize="12" fontFamily="monospace">GRID INTEGRITY</text>
            <text x="1650" y="505" fill="#5a7090" fontSize="11" fontFamily="monospace">SHIELD STATUS: OPTIMAL</text>
            <text x="1530" y="580" fill="#ff2e6c" fontSize="11" fontFamily="monospace">⚠ PHANTOM ACTIVITY IN BOUND</text>
          </g>
        )}

        {/* ============================================================
            CYBER CITY INTERACTIVE DISTRICT MAP (Summertime Saga town map)
            ============================================================ */}
        {location === 'city_map' && (
          <g className="bg-city-map">
            {/* Dark Cyber Map Ocean & Landmass */}
            <rect width="1920" height="1080" fill="#060b17" />
            <rect width="1920" height="1080" fill="url(#dotGrid)" opacity="0.65" />

            {/* Neon River flowing through city */}
            <path
              d="M0 620 Q480 660 880 540 T1600 480 T1920 400 L1920 490 Q1600 570 1200 620 T480 750 L0 730 Z"
              fill="#082b3d"
              stroke="#3df6ff"
              strokeWidth="2"
              opacity="0.85"
            />

            {/* Glowing Highway Roads */}
            <path d="M200 100 L600 450 L1100 480 L1600 300 L1850 700" fill="none" stroke="#ffb84d" strokeWidth="4" opacity="0.4" />
            <path d="M400 950 L600 450 L950 250 L1400 220" fill="none" stroke="#3df6ff" strokeWidth="3" opacity="0.35" />
            <path d="M1100 480 L1400 780 L1700 850" fill="none" stroke="#ff2e6c" strokeWidth="3" opacity="0.3" />

            {/* Sector Outlines & Districts */}
            {/* Sector 1: Civilian Core */}
            <polygon points="250,550 500,500 560,780 320,840" fill="#0d1f33" stroke="#3df6ff" strokeWidth="2" opacity="0.7" />
            <text x="380" y="660" fill="#3df6ff" fontSize="16" fontFamily="monospace" fontWeight="bold">SECTOR 1</text>
            <text x="380" y="685" fill="#7ba3c7" fontSize="12" fontFamily="monospace">CIVILIAN DISTRICT</text>

            {/* Sector 2: Metro Tech University */}
            <polygon points="540,240 850,210 920,440 620,470" fill="#132338" stroke="#ff9a76" strokeWidth="2" opacity="0.7" />
            <text x="690" y="330" fill="#ff9a76" fontSize="16" fontFamily="monospace" fontWeight="bold">SECTOR 2</text>
            <text x="690" y="355" fill="#c79a7b" fontSize="12" fontFamily="monospace">TECH UNIVERSITY</text>

            {/* Sector 3: Corporate Financial Tower */}
            <polygon points="960,180 1340,160 1420,410 1020,440" fill="#162038" stroke="#ffb84d" strokeWidth="2" opacity="0.7" />
            <text x="1140" y="280" fill="#ffb84d" fontSize="16" fontFamily="monospace" fontWeight="bold">SECTOR 3</text>
            <text x="1140" y="305" fill="#d4ba7b" fontSize="12" fontFamily="monospace">FINANCIAL TOWERS</text>

            {/* Sector 4: City Central Hospital */}
            <polygon points="1120,530 1480,500 1560,740 1200,770" fill="#0d292e" stroke="#78ffd6" strokeWidth="2" opacity="0.7" />
            <text x="1310" y="630" fill="#78ffd6" fontSize="16" fontFamily="monospace" fontWeight="bold">SECTOR 4</text>
            <text x="1310" y="655" fill="#7bc7b8" fontSize="12" fontFamily="monospace">CITY MEMORIAL HOSPITAL</text>

            {/* Sector 5: Dark Web Alley / Underground */}
            <polygon points="680,600 1050,560 1100,820 740,860" fill="#240c1e" stroke="#ff2e6c" strokeWidth="2" opacity="0.7" />
            <text x="860" y="710" fill="#ff2e6c" fontSize="16" fontFamily="monospace" fontWeight="bold">SECTOR 5</text>
            <text x="860" y="735" fill="#c77ba3" fontSize="12" fontFamily="monospace">DARK WEB CORRIDOR</text>

            {/* Sector 6: CCDU Headquarters */}
            <polygon points="1460,220 1820,200 1880,480 1520,500" fill="#0b2438" stroke="#39ff88" strokeWidth="2.5" opacity="0.8" />
            <text x="1640" y="340" fill="#39ff88" fontSize="17" fontFamily="monospace" fontWeight="bold">SECTOR 6</text>
            <text x="1640" y="365" fill="#7bc791" fontSize="12" fontFamily="monospace">CCDU COMMAND CITADEL</text>
          </g>
        )}

        {/* ============================================================
            FORENSICS INVESTIGATION LAB
            ============================================================ */}
        {location === 'forensics_lab' && (
          <g className="bg-forensics-lab">
            <rect width="1920" height="1080" fill="#070c18" />
            {/* Lab Glass Partition Wall */}
            <rect x="0" y="0" width="1920" height="650" fill="url(#glassWall)" />
            <line x1="0" y1="650" x2="1920" y2="650" stroke="#1d2f4d" strokeWidth="6" />

            {/* High-Tech Forensic Workbench */}
            <rect y="650" width="1920" height="430" fill="#091120" />
            <polygon points="200,650 1720,650 1860,1080 60,1080" fill="#0e1b30" stroke="#1b3259" strokeWidth="2" />

            {/* Primary Analysis Glass Screen (Center) */}
            <rect x="520" y="120" width="880" height="500" rx="16" fill="rgba(10, 22, 40, 0.85)" stroke="#3df6ff" strokeWidth="3" />
            <rect x="540" y="140" width="840" height="40" rx="6" fill="#132742" />
            <text x="560" y="166" fill="#3df6ff" fontSize="15" fontFamily="monospace" fontWeight="bold">◈ CCDU FORENSIC THREAT ANALYZER v4.2</text>
            <circle cx="1340" cy="160" r="7" fill="#39ff88" />

            {/* Left Rack: Server Blades */}
            <rect x="80" y="140" width="360" height="480" rx="10" fill="#0b1424" stroke="#253a5c" strokeWidth="2" />
            <g fill="#3df6ff" opacity="0.6">
              <rect x="110" y="170" width="300" height="12" rx="3" fill="#13233c" />
              <circle cx="130" cy="176" r="3" fill="#39ff88" />
              <rect x="110" y="200" width="300" height="12" rx="3" fill="#13233c" />
              <circle cx="130" cy="206" r="3" fill="#3df6ff" />
              <rect x="110" y="230" width="300" height="12" rx="3" fill="#13233c" />
              <circle cx="130" cy="236" r="3" fill="#ffb84d" />
              <rect x="110" y="260" width="300" height="12" rx="3" fill="#13233c" />
              <circle cx="130" cy="266" r="3" fill="#ff2e6c" />
            </g>

            {/* Right Screen: Network Packet Sniffer */}
            <rect x="1480" y="140" width="360" height="480" rx="10" fill="#0b1424" stroke="#ff2e6c" strokeWidth="2" />
            <rect x="1500" y="160" width="320" height="30" fill="#291220" />
            <text x="1520" y="180" fill="#ff2e6c" fontSize="13" fontFamily="monospace" fontWeight="bold">PACKET SNIFFER</text>
            <path d="M1510 240 Q1580 200 1650 250 T1780 220" stroke="#3df6ff" strokeWidth="2" fill="none" />
            <path d="M1510 320 Q1590 380 1670 290 T1800 330" stroke="#ff2e6c" strokeWidth="2" fill="none" />
          </g>
        )}
      </svg>

      {/* Foreground Interactive Content / Slots */}
      <div className="scene-content-layer">
        {children}
      </div>
    </div>
  )
}
