// CYBEROFFICE Leaderboard Modal
// High-tech agency roster displaying detective rankings, XP scores, and accuracy

import { useState, useEffect } from 'react'
import { getLeaderboard, resetLeaderboard } from '../data/leaderboard.js'
import { audio } from '../game/audio.js'

export default function LeaderboardModal({
  isOpen,
  onClose,
  playerName = 'Agent Tyler',
  currentScore = 0
}) {
  const [entries, setEntries] = useState([])
  const [filter, setFilter] = useState('all') // all | personal

  useEffect(() => {
    if (isOpen) {
      setEntries(getLeaderboard())
    }
  }, [isOpen])

  if (!isOpen) return null

  function handleReset() {
    audio.click()
    if (window.confirm('Reset leaderboard to default agency roster?')) {
      const def = resetLeaderboard()
      setEntries(def)
    }
  }

  const displayedEntries = filter === 'personal'
    ? entries.filter(e => e.isPlayer || e.name.toLowerCase().includes(playerName.toLowerCase()))
    : entries

  return (
    <div className="cyberdeck-overlay" onClick={onClose}>
      <div className="leaderboard-modal-chassis" onClick={(e) => e.stopPropagation()}>
        {/* Header Bar */}
        <div className="lb-header">
          <div className="lb-header-left">
            <span className="lb-eyebrow">◈ CCDU GLOBAL SURVEILLANCE ROSTER ◈</span>
            <h2 className="lb-title">SECURITY AGENT LEADERBOARD</h2>
          </div>
          <div className="lb-header-right">
            <button className="deck-close-btn" onClick={onClose} title="Close Leaderboard">✕</button>
          </div>
        </div>

        {/* Filter Controls & Stats Bar */}
        <div className="lb-sub-bar">
          <div className="lb-filter-tabs">
            <button
              className={`lb-tab ${filter === 'all' ? 'active' : ''}`}
              onClick={() => {
                audio.click()
                setFilter('all')
              }}
            >
              🌐 Global Agency Roster ({entries.length})
            </button>
            <button
              className={`lb-tab ${filter === 'personal' ? 'active' : ''}`}
              onClick={() => {
                audio.click()
                setFilter('personal')
              }}
            >
              👤 Your Recorded Runs
            </button>
          </div>

          <div className="lb-player-quick-badge">
            <span className="lb-pq-name">{playerName}</span>
            <span className="lb-pq-score">SESSION XP: {currentScore}</span>
          </div>
        </div>

        {/* Leaderboard Table */}
        <div className="lb-table-wrap">
          <table className="lb-table">
            <thead>
              <tr>
                <th className="th-rank">RANK</th>
                <th className="th-agent">DETECTIVE CALLSIGN</th>
                <th className="th-tier">TIER</th>
                <th className="th-xp">TOTAL XP</th>
                <th className="th-acc">ACCURACY</th>
                <th className="th-streak">STREAK</th>
                <th className="th-date">DATE</th>
              </tr>
            </thead>
            <tbody>
              {displayedEntries.map((entry) => {
                const isCurrentPlayer = entry.isPlayer || entry.name === playerName
                return (
                  <tr
                    key={entry.id || entry.rank}
                    className={`lb-row ${isCurrentPlayer ? 'player-row' : ''} rank-${entry.rank}`}
                  >
                    <td className="td-rank">
                      <span className="rank-badge">
                        {entry.rank === 1 && '🥇 #1'}
                        {entry.rank === 2 && '🥈 #2'}
                        {entry.rank === 3 && '🥉 #3'}
                        {entry.rank > 3 && `#${entry.rank}`}
                      </span>
                    </td>
                    <td className="td-agent">
                      <div className="agent-cell">
                        <span className="agent-icon">{entry.badgeIcon || '🛡️'}</span>
                        <div>
                          <div className="agent-name">
                            {entry.name}
                            {isCurrentPlayer && <span className="you-pill">YOU</span>}
                          </div>
                          <div className="agent-role">{entry.role || 'CCDU Agent'}</div>
                        </div>
                      </div>
                    </td>
                    <td className="td-tier">
                      <span className={`tier-badge tier-${entry.tier?.toLowerCase()?.replace('-', '')}`}>
                        {entry.tier}
                      </span>
                    </td>
                    <td className="td-xp">
                      <span className="xp-val">{entry.score} XP</span>
                    </td>
                    <td className="td-acc">
                      <span className="acc-val">{entry.accuracy}%</span>
                    </td>
                    <td className="td-streak">
                      <span className="streak-val">🔥 x{entry.streak}</span>
                    </td>
                    <td className="td-date">
                      <span className="date-val">{entry.date}</span>
                    </td>
                  </tr>
                )
              })}

              {displayedEntries.length === 0 && (
                <tr>
                  <td colSpan="7" className="td-empty">
                    No personal runs recorded yet. Complete an incident chapter to register on the leaderboard!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer Bar */}
        <div className="lb-footer">
          <button className="btn btn-secondary-vn btn-sm" onClick={handleReset}>
            ↻ Reset to Default Roster
          </button>
          <div className="lb-footer-hint">
            💡 Scores are determined by XP earned, accuracy percentage, and consecutive streak multipliers.
          </div>
          <button className="btn btn-primary btn-sm" onClick={onClose}>
            CLOSE LEADERBOARD
          </button>
        </div>
      </div>
    </div>
  )
}
