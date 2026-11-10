// CYBEROFFICE: Interactive District & Facility Radar Map
// Summertime Saga town map presentation showing office and facility sectors

import { useState } from 'react'
import { CHAPTERS } from '../data/chapters.js'
import { audio } from '../game/audio.js'

export default function CityMap({
  unlockedIndex = 0,
  doneIndexes = [],
  onSelectChapter,
  onOpenDeck
}) {
  const [hoveredPin, setHoveredPin] = useState(null)

  // Pin coordinates across the visual facility map
  const PIN_COORDINATES = [
    { x: 26, y: 62 }, // Sector 1: Workstation Inboxes
    { x: 38, y: 32 }, // Sector 2: Corporate Call Center
    { x: 62, y: 26 }, // Sector 3: Breakroom & Parking Lot
    { x: 70, y: 65 }, // Sector 4: Executive Suite & Finance
    { x: 48, y: 72 }, // Sector 5: Access Turnstiles & Secure Doors
    { x: 86, y: 34 }  // Sector 6: Central Servers & Supply Chain
  ]

  return (
    <div className="city-map-interactive-view">
      {/* Map Header Bar */}
      <div className="map-hud-bar">
        <div className="map-hud-left">
          <div className="map-eyebrow">◈ CYBEROFFICE FACILITY SURVEILLANCE RADAR ◈</div>
          <h1 className="map-title">SELECT INCIDENT SECTOR</h1>
        </div>
        <div className="map-hud-right">
          <button className="btn btn-deck-trigger" onClick={onOpenDeck}>
            📱 OPEN CYBERDECK
          </button>
        </div>
      </div>

      {/* Interactive Sector Hotspots */}
      <div className="map-pins-container">
        {CHAPTERS.map((ch, idx) => {
          const coords = PIN_COORDINATES[idx] || { x: 50, y: 50 }
          const isDone = doneIndexes.includes(idx)
          const isUnlocked = idx <= unlockedIndex
          const isCurrent = idx === unlockedIndex && !isDone
          const isHovered = hoveredPin === idx

          return (
            <div
              key={ch.id}
              className={`district-pin-wrap ${isDone ? 'done' : ''} ${isCurrent ? 'current' : ''} ${isUnlocked ? 'unlocked' : 'locked'}`}
              style={{ left: `${coords.x}%`, top: `${coords.y}%` }}
              onMouseEnter={() => {
                audio.hover()
                setHoveredPin(idx)
              }}
              onMouseLeave={() => setHoveredPin(null)}
              onClick={() => {
                if (isUnlocked) {
                  audio.click()
                  onSelectChapter(idx)
                } else {
                  audio.wrong()
                }
              }}
            >
              {/* Radar Ping Pulse on current active sector */}
              {isCurrent && <div className="pin-radar-ring" />}

              {/* Glowing Sector Pin Icon */}
              <div className="district-pin-icon">
                <span className="pin-glyph">{ch.icon}</span>
                <span className="pin-number">SECTOR {idx + 1}</span>
              </div>

              {/* Status Badge */}
              <div className="pin-status-pill">
                {isDone ? 'SECURED ✔' : isCurrent ? 'UNDER ATTACK ⚠' : isUnlocked ? 'READY' : 'LOCKED 🔒'}
              </div>

              {/* Hover Tooltip */}
              {isHovered && (
                <div className="district-tooltip">
                  <div className="tt-threat" data-threat={ch.threat}>
                    THREAT LEVEL: {ch.threat}
                  </div>
                  <div className="tt-title">{ch.title}</div>
                  <div className="tt-sub">{ch.category}</div>
                  <div className="tt-brief">{ch.missionBrief}</div>
                  <div className="tt-action">
                    {isUnlocked ? 'CLICK TO DEPLOY INVESTIGATION ▶' : 'LOCKED — SECURE PREVIOUS SECTOR FIRST'}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Bottom Status Legend */}
      <div className="map-bottom-legend">
        <div className="legend-item">
          <span className="legend-dot green" /> Secured Sectors: {doneIndexes.length}/{CHAPTERS.length}
        </div>
        <div className="legend-item">
          <span className="legend-dot cyan" /> Active Sector: {unlockedIndex + 1}
        </div>
        <div className="legend-item">
          <span className="legend-dot amber" /> Syndicate Target: PHANTOM / The Shoal
        </div>
      </div>
    </div>
  )
}
