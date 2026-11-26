// CYBEROFFICE Detective HUD
// Includes Agent status, shields, XP progression, CyberDeck phone trigger,
// Background Cyber Soundtrack controls, Leaderboard, and Speed Drill triggers

import { useState } from 'react'
import { audio } from '../game/audio.js'

export default function HUD({
  lives = 3,
  xp = 0,
  streak = 0,
  playerName = 'Agent Tyler',
  onOpenDeck,
  onOpenLeaderboard,
  onOpenDrill,
  onOpenCert,
  onToggleMute,
  isMuted = false
}) {
  const [track, setTrack] = useState('cyber_noir')
  const [showMusicMenu, setShowMusicMenu] = useState(false)
  const xpPct = Math.min(100, (xp % 200) / 2)
  const level = Math.floor(xp / 200) + 1

  function handleSwitchTrack(tKey) {
    audio.click()
    setTrack(tKey)
    audio.setTrack(tKey)
    setShowMusicMenu(false)
  }

  return (
    <header className="cyber-hud-bar">
      {/* Left: Agent Profile & Shields */}
      <div className="hud-left-group">
        <div className="hud-agent-tag">
          <span className="agent-rank-dot" />
          <span className="agent-callsign">{playerName.toUpperCase()}</span>
          <span className="agent-badge-id">CCDU #7741</span>
        </div>

        <div className="hud-shields-cluster">
          <span className="shield-label">DEFENSE SHIELDS:</span>
          <div className="shield-cells">
            {Array.from({ length: 3 }, (_, i) => (
              <div
                key={i}
                className={`shield-cell ${i < lives ? 'active' : 'depleted'}`}
                title={i < lives ? 'Shield Active' : 'Shield Depleted'}
              >
                🛡️
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Center: XP Progression & Level */}
      <div className="hud-center-group">
        <div className="hud-level-badge">LVL {level}</div>
        <div className="hud-xp-meter-wrap">
          <div className="hud-xp-labels">
            <span className="xp-current">{xp} XP</span>
            <span className="xp-target">{(level) * 200} XP NEXT</span>
          </div>
          <div className="hud-xp-track">
            <div className="hud-xp-fill" style={{ width: `${xpPct}%` }} />
          </div>
        </div>

        {/* Streak Counter */}
        {streak > 0 && (
          <div className={`hud-streak-pill ${streak >= 3 ? 'on-fire' : ''}`}>
            {streak >= 3 ? `🔥 x${streak} STREAK` : `⚡ x${streak}`}
          </div>
        )}
      </div>

      {/* Right: Quick Action Controls + Cyber Soundtrack Menu */}
      <div className="hud-right-group">
        {/* Leaderboard Trigger */}
        <button
          className="hud-quick-btn lb-btn"
          onClick={() => {
            audio.click()
            if (onOpenLeaderboard) onOpenLeaderboard()
          }}
          title="View Agent Leaderboard"
        >
          🏆 <span className="btn-label-text">RANKS</span>
        </button>

        {/* Rapid Speed Drill Trigger */}
        <button
          className="hud-quick-btn drill-btn"
          onClick={() => {
            audio.click()
            if (onOpenDrill) onOpenDrill()
          }}
          title="Launch Rapid Response Speed Drill"
        >
          ⚡ <span className="btn-label-text">DRILL</span>
        </button>

        {/* Certificate Credential Trigger */}
        {onOpenCert && (
          <button
            className="hud-quick-btn cert-btn"
            onClick={() => {
              audio.click()
              onOpenCert()
            }}
            title="View Security Awareness Certificate"
          >
            📜 <span className="btn-label-text">CERT</span>
          </button>
        )}

        {/* Cyber Music Controller */}
        <div className="hud-music-menu-wrap">
          <button
            className="hud-quick-btn music-btn"
            onClick={() => setShowMusicMenu((prev) => !prev)}
            title="Cyber Soundtrack Selector"
          >
            🎵 <span className="btn-label-text">{isMuted ? 'MUSIC OFF' : 'SOUNDTRACK'}</span>
          </button>

          {showMusicMenu && (
            <div className="hud-music-dropdown">
              <div className="dropdown-title">⚡ CYBERPUNK SOUNDTRACK</div>
              <button
                className={`track-option-btn ${track === 'cyber_noir' ? 'active' : ''}`}
                onClick={() => handleSwitchTrack('cyber_noir')}
              >
                ▶ Cyber-Noir (Detective Theme)
              </button>
              <button
                className={`track-option-btn ${track === 'neon_pulse' ? 'active' : ''}`}
                onClick={() => handleSwitchTrack('neon_pulse')}
              >
                ▶ Neon Pulse (Synthwave Beat)
              </button>
              <button
                className={`track-option-btn ${track === 'matrix_lockdown' ? 'active' : ''}`}
                onClick={() => handleSwitchTrack('matrix_lockdown')}
              >
                ▶ Matrix Lockdown (High Tension)
              </button>
              <div className="dropdown-divider" />
              <button className="track-option-btn mute-opt" onClick={onToggleMute}>
                {isMuted ? '🔊 Unmute All Audio' : '🔇 Mute Audio'}
              </button>
            </div>
          )}
        </div>

        {/* CyberDeck Trigger */}
        <button
          className="hud-quick-btn deck-btn"
          onClick={() => {
            audio.click()
            if (onOpenDeck) onOpenDeck()
          }}
          title="Open CyberDeck (Smartphone)"
        >
          📱 <span className="btn-label-text">CYBERDECK</span>
        </button>

        {/* Master Audio Mute */}
        <button
          className="hud-quick-btn audio-btn"
          onClick={() => {
            if (onToggleMute) onToggleMute()
          }}
          title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
        >
          {isMuted ? '🔇' : '🔊'}
        </button>
      </div>
    </header>
  )
}
