// CYBEROFFICE: Rapid Response Training Drill (Speed Mode)
// 10-second timer per incident, rapid-fire decisions, combo streaks, and leaderboard integration

import { useState, useEffect } from 'react'
import { audio } from '../game/audio.js'

const DRILL_QUESTIONS = [
  {
    source: 'SMS: +1 (800) 555-0144',
    title: 'Urgent Bank Freeze Notice',
    body: 'Your debit card was frozen due to 3 failed PIN attempts. Click bit.ly/bank-auth to restore access immediately.',
    answer: 'phishing',
    vector: 'Smishing',
    clue: 'Uses generic URL shortener (bit.ly) and manufactures urgency.'
  },
  {
    source: 'Desk Phone: Ext. 402',
    title: 'IT Support VPN Password Reset',
    body: '"Hello Tyler, this is IT. We are upgrading network certificates. Please read off your 6-digit Authenticator code."',
    answer: 'phishing',
    vector: 'Vishing (MFA Theft)',
    clue: 'Legitimate IT departments never ask you to verbally state MFA one-time passcodes.'
  },
  {
    source: 'Physical Object: Breakroom Table',
    title: 'Unattended USB Flash Drive',
    body: 'Found on table with label: "CONFIDENTIAL — EXECUTIVE SALARIES 2041.xlsx"',
    answer: 'phishing',
    vector: 'Baiting (BadUSB)',
    clue: 'Classic USB drop exploiting curiosity to trigger automatic keystroke injection.'
  },
  {
    source: 'hr-portal@cyberoffice-corp.com',
    title: 'Benefits Portal Annual Review',
    body: 'Please log in to your standard Okta Single Sign-On dashboard to review your 2041 healthcare selections before Nov 30.',
    answer: 'safe',
    vector: 'Legitimate Corporate HR',
    clue: 'Directs to existing internal SSO portal with a multi-week deadline and zero credential requests.'
  },
  {
    source: 'Physical Door: East Turnstiles',
    title: 'Delivery Driver Holding Heavy Catering',
    body: 'A person holding two full catering urns smiles: "My hands are full, could you please catch the badge door for me?"',
    answer: 'phishing',
    vector: 'Tailgating / Piggybacking',
    clue: 'Individual holds heavy items to make it awkward to say no. Violates "One Badge, One Entry" policy.'
  },
  {
    source: 'accounting@vendor-supplies.com',
    title: 'New Banking Wire Instructions',
    body: 'Due to a tax audit, please send payment for invoice #8849 ($45,000) to our new offshore Swiss account CH93...',
    answer: 'phishing',
    vector: 'Vendor IBAN Swap',
    clue: 'Sudden change of vendor bank details without secondary out-of-band telephone verification.'
  },
  {
    source: 'david.qa@cyberoffice-corp.com',
    title: 'Code Review on GitHub PR #44',
    body: 'Left a few comments on the API rate-limiter pull request. Take a look when you get a chance!',
    answer: 'safe',
    vector: 'Authentic Peer Communication',
    clue: 'Normal daily collaboration referencing existing tools with no urgency or requests.'
  }
]

export default function TrainingDrillModal({
  isOpen,
  onClose,
  onAddScore
}) {
  const [qIdx, setQIdx] = useState(0)
  const [timeLeft, setTimeLeft] = useState(10)
  const [score, setScore] = useState(0)
  const [combo, setCombo] = useState(0)
  const [feedback, setFeedback] = useState(null) // correct | wrong | timeout
  const [gameOver, setGameOver] = useState(false)

  // 10-second countdown timer
  useEffect(() => {
    if (!isOpen || gameOver || feedback) return
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          handleAnswer(null, true) // Timeout
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [isOpen, qIdx, gameOver, feedback])

  if (!isOpen) return null

  function handleAnswer(choice, isTimeout = false) {
    const q = DRILL_QUESTIONS[qIdx]
    let isCorrect = false

    if (isTimeout) {
      audio.lifeLost()
      setFeedback({ type: 'timeout', q })
      setCombo(0)
    } else {
      isCorrect = choice === q.answer
      if (isCorrect) {
        audio.correct()
        const addedXp = 30 + combo * 10
        setScore((prev) => prev + addedXp)
        setCombo((prev) => prev + 1)
        if (onAddScore) onAddScore(addedXp)
        setFeedback({ type: 'correct', q, addedXp })
      } else {
        audio.wrong()
        setCombo(0)
        setFeedback({ type: 'wrong', q })
      }
    }

    setTimeout(() => {
      setFeedback(null)
      setTimeLeft(10)
      if (qIdx < DRILL_QUESTIONS.length - 1) {
        setQIdx((prev) => prev + 1)
      } else {
        audio.levelUp()
        setGameOver(true)
      }
    }, 1800)
  }

  function handleRestart() {
    audio.click()
    setQIdx(0)
    setTimeLeft(10)
    setScore(0)
    setCombo(0)
    setFeedback(null)
    setGameOver(false)
  }

  const currentQ = DRILL_QUESTIONS[qIdx]

  return (
    <div className="cyberdeck-overlay" onClick={onClose}>
      <div className="drill-modal-chassis" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="drill-header">
          <div>
            <div className="drill-eyebrow">⚡ RAPID RESPONSE TRAINING DRILL</div>
            <h2 className="drill-title">SPEED ASSESSMENT // 10s TIME ATTACK</h2>
          </div>
          <button className="deck-close-btn" onClick={onClose}>✕</button>
        </div>

        {!gameOver ? (
          <>
            {/* Status Bar: Timer, Score, Combo */}
            <div className="drill-status-bar">
              <div className="drill-time-wrap">
                <span className="drill-time-label">TIME REMAINING:</span>
                <span className={`drill-time-val ${timeLeft <= 3 ? 'urgent' : ''}`}>{timeLeft}s</span>
                <div className="drill-time-bar">
                  <div
                    className="drill-time-fill"
                    style={{
                      width: `${(timeLeft / 10) * 100}%`,
                      background: timeLeft <= 3 ? 'var(--magenta)' : 'var(--cyan)'
                    }}
                  />
                </div>
              </div>

              <div className="drill-stats-col">
                <div className="drill-stat-box">
                  <span className="d-label">SCORE</span>
                  <span className="d-val">{score} XP</span>
                </div>
                <div className="drill-stat-box">
                  <span className="d-label">COMBO</span>
                  <span className="d-val">{combo > 0 ? `🔥 x${combo}` : '0'}</span>
                </div>
              </div>
            </div>

            {/* Incident Question Card */}
            <div className="drill-card">
              <div className="drill-source-chip">SOURCE: {currentQ.source}</div>
              <h3 className="drill-q-title">{currentQ.title}</h3>
              <p className="drill-q-body">{currentQ.body}</p>
            </div>

            {/* Feedback Overlay */}
            {feedback && (
              <div className={`drill-feedback-pill ${feedback.type}`}>
                {feedback.type === 'correct' && `✔ CORRECT! +${feedback.addedXp} XP (${feedback.q.vector})`}
                {feedback.type === 'wrong' && `✘ INCORRECT! This was ${feedback.q.vector}`}
                {feedback.type === 'timeout' && `⌛ TIME EXPIRED! This was ${feedback.q.vector}`}
                <div className="drill-feedback-clue">{feedback.q.clue}</div>
              </div>
            )}

            {/* Quick-fire Decision Buttons */}
            <div className="drill-actions-row">
              <button
                className="btn btn-safe drill-btn"
                disabled={!!feedback}
                onClick={() => handleAnswer('safe')}
              >
                ✅ VERIFY SAFE
              </button>
              <button
                className="btn btn-danger drill-btn"
                disabled={!!feedback}
                onClick={() => handleAnswer('phishing')}
              >
                🚨 FLAG ATTACK
              </button>
            </div>
          </>
        ) : (
          <div className="drill-results-card">
            <div className="drill-complete-icon">🎖️</div>
            <h3 className="drill-complete-title">DRILL ASSESSMENT COMPLETE</h3>
            <div className="drill-final-score">TOTAL EARNED: {score} XP</div>
            <p className="drill-eval-text">
              Rapid response cognitive reflexes verified. All XP earned has been credited to your active session and detective rank!
            </p>
            <div className="drill-end-actions">
              <button className="btn btn-primary" onClick={handleRestart}>↻ RETRY DRILL</button>
              <button className="btn btn-secondary-vn" onClick={onClose}>RETURN TO WORKSPACE</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
