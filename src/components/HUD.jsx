// High-Tech Cyber Detective HUD
// Sleek glassmorphism status bar with shields, XP progression, streak, and CyberDeck trigger

import { audio } from '../game/audio.js'

export default function HUD({
  lives = 3,
  xp = 0,
  streak = 0,
  onOpenDeck,
  onToggleMute,
  isMuted = false
}) {
  const xpPct = Math.min(100, (xp % 200) / 2)
  const level = Math.floor(xp / 200) + 1

  return (
    <header className="cyber-hud-bar">
      {/* Left: Agent Profile & Shields */}
      <div className="hud-left-group">
        <div className="hud-agent-tag">
          <span className="agent-rank-dot" />
          <span className="agent-callsign">AGENT TYLER</span>
          <span className="agent-badge-id">CCDU #7741</span>
        </div>

        <div className="hud-shields-cluster">
          <span className="shield-label">SHIELDS:</span>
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

      {/* Right: Quick Action Controls */}
      <div className="hud-right-group">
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
