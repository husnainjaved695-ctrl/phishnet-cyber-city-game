// CYBEROFFICE: Social Engineering Awareness Training Game
// Visual Novel & Point-and-Click Detective Adventure
// Comprehensive Curriculum Covering All Major Social Engineering Vectors

import { useEffect, useRef, useState } from 'react'
import SceneBackground from './components/SceneBackground.jsx'
import CharacterPortrait from './components/CharacterPortrait.jsx'
import VisualNovelScene from './components/VisualNovelScene.jsx'
import CityMap from './components/CityMap.jsx'
import EmailCard from './components/EmailCard.jsx'
import HUD from './components/HUD.jsx'
import CyberDeck from './components/CyberDeck.jsx'
import ToastLayer from './components/ToastLayer.jsx'
import { audio } from './game/audio.js'
import { STORY_PANELS } from './data/story.js'
import { CHAPTERS } from './data/chapters.js'
import { ACHIEVEMENTS } from './data/achievements.js'

const XP_PER_CORRECT = 25

const initialState = {
  screen: 'title', // title | story | map | chapterIntro | game | caseFailed | chapterComplete | finalResults
  storyIdx: 0,
  chapterIdx: 0,
  emailIdx: 0,
  lives: 3,
  villainHealth: 5,
  xp: 0,
  streak: 0,
  maxStreak: 0,
  mistakesThisChapter: 0,
  totalCorrect: 0,
  totalSeen: 0,
  chapterUnlocked: 0,
  chaptersDone: [],
  achievements: [],
  answered: false,
  lastCorrect: null
}

export default function App() {
  const [s, setS] = useState(initialState)
  const [deckOpen, setDeckOpen] = useState(false)
  const [muted, setMuted] = useState(false)
  const [toasts, setToasts] = useState([])
  const [titleAnim, setTitleAnim] = useState(false)
  const audioUnlocked = useRef(false)

  // Unlock Web Audio on first gesture and start cyber background music
  useEffect(() => {
    const unlock = () => {
      if (audioUnlocked.current) return
      audioUnlocked.current = true
      audio.startMusic()
      window.removeEventListener('pointerdown', unlock)
    }
    window.addEventListener('pointerdown', unlock)
    return () => window.removeEventListener('pointerdown', unlock)
  }, [])

  // Keyboard shortcut to toggle CyberDeck (P or D)
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'p' || e.key === 'P' || e.key === 'd' || e.key === 'D') {
        setDeckOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  // Title entrance animation
  useEffect(() => {
    if (s.screen === 'title') {
      setTimeout(() => setTitleAnim(true), 120)
    } else {
      setTitleAnim(false)
    }
  }, [s.screen])

  // Story sound effects
  useEffect(() => {
    if (s.screen !== 'story') return
    const panel = STORY_PANELS[s.storyIdx]
    if (panel?.sound && audio[panel.sound]) {
      setTimeout(() => audio[panel.sound](), 150)
    }
  }, [s.storyIdx, s.screen])

  // Play incoming alert when entering new incident
  useEffect(() => {
    if (s.screen === 'game') {
      const ch = CHAPTERS[s.chapterIdx]
      const email = ch?.emails[s.emailIdx]
      if (email?.type === 'phone_call') {
        setTimeout(() => audio.vishingRing(), 250)
      } else if (email?.type === 'usb_drop') {
        setTimeout(() => audio.usbInsert(), 250)
      } else if (email?.type === 'physical_tailgate') {
        setTimeout(() => audio.badgeScan(), 250)
      } else {
        setTimeout(() => audio.newEmail(), 250)
      }
    }
  }, [s.emailIdx, s.screen, s.chapterIdx])

  function pushToast(icon, text) {
    audio.achievement()
    const id = Date.now() + Math.random()
    setToasts((t) => [...t, { id, icon, text }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3400)
  }

  function grantAchievement(key, list) {
    if (list.includes(key)) return list
    const a = ACHIEVEMENTS[key] || { name: key, icon: '🏆' }
    pushToast(a.icon, `Commendation: ${a.name}`)
    return [...list, key]
  }

  function toggleMute() {
    audio.click()
    const m = audio.toggleMute()
    setMuted(m)
  }

  // --- Screen transitions ---
  function startStory() {
    audio.incomingTransmission()
    audio.startMusic()
    setS((p) => ({ ...p, screen: 'story', storyIdx: 0 }))
  }

  function nextStoryPanel() {
    audio.click()
    setS((p) => {
      if (p.storyIdx < STORY_PANELS.length - 1) {
        return { ...p, storyIdx: p.storyIdx + 1 }
      }
      return { ...p, screen: 'map' }
    })
  }

  function goToMap() {
    audio.click()
    setS((p) => ({ ...p, screen: 'map' }))
  }

  function enterChapter(i) {
    audio.newEmail()
    setS((p) => ({
      ...p,
      chapterIdx: i,
      emailIdx: 0,
      lives: 3,
      villainHealth: CHAPTERS[i].emails.length,
      streak: 0,
      mistakesThisChapter: 0,
      answered: false,
      screen: 'chapterIntro'
    }))
  }

  function startCase() {
    audio.click()
    setS((p) => ({ ...p, screen: 'game', answered: false }))
  }

  function submitAnswer(choice) {
    setS((p) => {
      if (p.answered) return p
      const ch = CHAPTERS[p.chapterIdx]
      const email = ch.emails[p.emailIdx]
      const correct = choice === email.answer

      if (correct) {
        audio.correct()
      } else {
        audio.wrong()
      }

      let achievements = p.achievements
      let streak = p.streak
      let maxStreak = p.maxStreak
      let lives = p.lives
      let villainHealth = p.villainHealth
      let mistakes = p.mistakesThisChapter

      if (correct) {
        streak += 1
        villainHealth -= 1
        maxStreak = Math.max(maxStreak, streak)
        if (streak >= 5) achievements = grantAchievement('sharpEye', achievements)
      } else {
        streak = 0
        lives -= 1
        mistakes += 1
        audio.lifeLost()
      }

      return {
        ...p,
        answered: true,
        lastCorrect: correct,
        totalSeen: p.totalSeen + 1,
        totalCorrect: p.totalCorrect + (correct ? 1 : 0),
        xp: p.xp + (correct ? XP_PER_CORRECT : 0),
        streak,
        maxStreak,
        lives,
        villainHealth,
        mistakesThisChapter: mistakes,
        achievements
      }
    })
  }

  function nextEmail() {
    audio.click()
    setS((p) => {
      const ch = CHAPTERS[p.chapterIdx]

      if (p.lives <= 0) {
        audio.gameOver()
        return { ...p, screen: 'caseFailed' }
      }

      if (p.emailIdx < ch.emails.length - 1) {
        return { ...p, emailIdx: p.emailIdx + 1, answered: false }
      }

      // Chapter complete
      audio.levelUp()
      let achievements = p.achievements
      if (p.mistakesThisChapter === 0) achievements = grantAchievement('noBait', achievements)
      if (ch.id === 0) achievements = grantAchievement('rookieDone', achievements)
      if (ch.id === 2) achievements = grantAchievement('whaleHunter', achievements)
      if (ch.id === CHAPTERS.length - 1) achievements = grantAchievement('citySaver', achievements)

      const chaptersDone = p.chaptersDone.includes(p.chapterIdx)
        ? p.chaptersDone
        : [...p.chaptersDone, p.chapterIdx]
      const chapterUnlocked = Math.max(p.chapterUnlocked, p.chapterIdx + 1)
      const isLast = ch.id === CHAPTERS.length - 1

      return {
        ...p,
        chaptersDone,
        chapterUnlocked,
        achievements,
        screen: isLast ? 'finalResults' : 'chapterComplete'
      }
    })
  }

  function retryChapter() {
    enterChapter(s.chapterIdx)
  }

  function restartGame() {
    audio.click()
    setS({ ...initialState, screen: 'title' })
  }

  const ch = CHAPTERS[s.chapterIdx] || CHAPTERS[0]
  const email = ch?.emails[s.emailIdx] || ch.emails[0]
  const storyPanel = STORY_PANELS[s.storyIdx]

  // Determine active background location
  let activeLocation = 'ccdu_hub'
  if (s.screen === 'title') activeLocation = 'ccdu_hub'
  else if (s.screen === 'story') activeLocation = 'ccdu_hub'
  else if (s.screen === 'map') activeLocation = 'city_map'
  else if (s.screen === 'chapterIntro' || s.screen === 'game') activeLocation = ch.sectorBg || 'forensics_lab'
  else if (s.screen === 'caseFailed' || s.screen === 'chapterComplete' || s.screen === 'finalResults') activeLocation = 'forensics_lab'

  return (
    <div className="game-shell vn-adventure-root">
      <SceneBackground location={activeLocation} threatLevel={ch?.threat}>
        <ToastLayer toasts={toasts} />

        {/* Global HUD available during game / map / cases */}
        {s.screen !== 'title' && s.screen !== 'story' && (
          <HUD
            lives={s.lives}
            xp={s.xp}
            streak={s.streak}
            onOpenDeck={() => setDeckOpen(true)}
            onToggleMute={toggleMute}
            isMuted={muted}
          />
        )}

        {/* ============================================================
            1. TITLE SCREEN
            ============================================================ */}
        {s.screen === 'title' && (
          <div className={`title-screen-vn ${titleAnim ? 'title-visible' : ''}`}>
            {/* Left illustrated character showcase */}
            <div className="title-character-spotlight">
              <CharacterPortrait character="echo" expression="proud" size={420} glow={true} />
            </div>

            {/* Right main menu card */}
            <div className="title-menu-card">
              <div className="title-eyebrow">◈ CYBEROFFICE // FINAL YEAR PROJECT ◈</div>
              <h1 className="title-logo-text">CYBEROFFICE</h1>
              <div className="title-tagline">SOCIAL ENGINEERING AWARENESS TRAINING GAME</div>
              <p className="title-description">
                A point-and-click detective training game. Detect real-world social engineering attacks: phishing, vishing phone scams, USB drop baiting, executive pretexting, and tailgating before company assets are compromised.
              </p>

              <div className="title-features-strip">
                <span className="feature-pill">✉️ Phishing & Smishing</span>
                <span className="feature-pill">📞 Vishing & AI Voice Calls</span>
                <span className="feature-pill">💾 USB Drop Baiting</span>
                <span className="feature-pill">🚪 Physical Tailgating</span>
                <span className="feature-pill">🎵 Cyber Soundtrack</span>
              </div>

              <div className="title-cta-group">
                <button className="btn btn-mission-start" onClick={startStory}>
                  <span className="btn-glyph">▶</span>
                  <span className="btn-text-wrap">
                    <span className="btn-label-primary">START TRAINING SIMULATION</span>
                    <span className="btn-label-sub">Begin Detective Briefing & Audio</span>
                  </span>
                </button>

                <div className="title-cta-subrow">
                  <button className="btn btn-secondary-vn" onClick={() => setS((p) => ({ ...p, screen: 'map' }))}>
                    🗺️ FACILITY RADAR
                  </button>
                  <button className="btn btn-secondary-vn" onClick={() => setDeckOpen(true)}>
                    📱 CYBERPEDIA
                  </button>
                  <button className="btn btn-secondary-vn" onClick={toggleMute}>
                    {muted ? '🔇' : '🔊 MUSIC'}
                  </button>
                </div>
              </div>

              <div className="title-bottom-footer">
                <span>CYBEROFFICE DEFENSE SIMULATION v4.2</span>
                <span>•</span>
                <span>ACADEMIC FYP</span>
                <span>•</span>
                <span>PRESS 'P' FOR CYBERDECK</span>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            2. CINEMATIC STORY PANELS (Visual Novel Mode)
            ============================================================ */}
        {s.screen === 'story' && storyPanel && (
          <div className="story-vn-wrapper">
            <div className="story-nav-bar">
              <span className="intel-progress">INTEL BRIEFING {s.storyIdx + 1} / {STORY_PANELS.length}</span>
              <button className="btn btn-sm btn-skip" onClick={goToMap}>SKIP TO FACILITY RADAR ▶▶</button>
            </div>

            <VisualNovelScene
              speaker={storyPanel.speaker}
              speakerName={storyPanel.speakerName}
              speakerRole={storyPanel.speakerRole}
              expression={storyPanel.expression}
              leftChar={storyPanel.leftChar}
              rightChar={storyPanel.rightChar}
              eyebrow={storyPanel.eyebrow}
              text={storyPanel.text}
              onContinue={nextStoryPanel}
              continueLabel={s.storyIdx < STORY_PANELS.length - 1 ? 'Next Briefing ▶' : 'Deploy to CyberOffice Radar ▶'}
            />
          </div>
        )}

        {/* ============================================================
            3. INTERACTIVE FACILITY MAP SCREEN
            ============================================================ */}
        {s.screen === 'map' && (
          <CityMap
            unlockedIndex={s.chapterUnlocked}
            doneIndexes={s.chaptersDone}
            onSelectChapter={enterChapter}
            onOpenDeck={() => setDeckOpen(true)}
          />
        )}

        {/* ============================================================
            4. CHAPTER INTRO BRIEFING
            ============================================================ */}
        {s.screen === 'chapterIntro' && ch && (
          <div className="chapter-briefing-view">
            <div className="chapter-briefing-header">
              <div className="briefing-badge">
                <span className="case-num">SECTOR {String(ch.id + 1).padStart(2, '0')}</span>
                <span className="case-title">{ch.title}</span>
                <span className="case-loc">📍 {ch.location}</span>
              </div>
              <div className="threat-indicator-pill" data-threat={ch.threat}>
                THREAT LEVEL: {ch.threat}
              </div>
            </div>

            <VisualNovelScene
              speaker="echo"
              leftChar="agent"
              rightChar="echo"
              expression="analyzing"
              eyebrow={`SECTOR ${ch.id + 1} // ${ch.category.toUpperCase()}`}
              text={ch.intro}
              onContinue={startCase}
              continueLabel="▶ OPEN WORKSPACE — BEGIN INCIDENT TRIAGE"
            />

            <div className="briefing-back-tray">
              <button className="btn btn-secondary-vn" onClick={goToMap}>
                ← RETURN TO FACILITY RADAR
              </button>
            </div>
          </div>
        )}

        {/* ============================================================
            5. GAMEPLAY / INCIDENT INVESTIGATION WORKBENCH
            ============================================================ */}
        {s.screen === 'game' && ch && email && (
          <div className="investigation-screen-layout">
            {/* Top Case Header Bar */}
            <div className="investigation-top-bar">
              <div className="inv-case-meta">
                <span className="inv-case-chip">SECTOR {ch.id + 1}</span>
                <span className="inv-case-name">{ch.title}</span>
                <span className="inv-case-sub">{ch.sub}</span>
              </div>

              <div className="inv-progress-chip">
                INCIDENT {s.emailIdx + 1} <span className="sep">/</span> {ch.emails.length}
              </div>
            </div>

            {/* Investigation Grid */}
            <div className="investigation-stage-grid">
              {/* Left Side: ECHO Assistant reaction portrait */}
              <div className="investigation-assistant-column">
                <div className="assistant-card">
                  <CharacterPortrait
                    character="echo"
                    expression={
                      s.answered
                        ? s.lastCorrect
                          ? 'proud'
                          : 'alert'
                        : 'analyzing'
                    }
                    size={280}
                  />
                  <div className="assistant-speech-bubble">
                    <div className="as-name">ECHO // TELEMETRY ADVISOR</div>
                    <div className="as-text">
                      {s.answered
                        ? s.lastCorrect
                          ? '“Threat neutralized! Behavioral and technical indicators verified in CCDU ledger.”'
                          : '“Social engineering breach! Notice how the attacker exploited urgency or trust.”'
                        : '“Analyze the protocol headers, voice waveform, or hardware payload before giving your verdict.”'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Center: The Case Intercept Card */}
              <div className="investigation-main-column">
                <EmailCard
                  email={email}
                  answered={s.answered}
                  correct={s.lastCorrect}
                  onAnswer={submitAnswer}
                  onNext={nextEmail}
                  chapter={ch}
                />
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            6. CASE FAILED (Breach Occurred)
            ============================================================ */}
        {s.screen === 'caseFailed' && (
          <div className="result-vn-modal danger-theme">
            <div className="result-vn-card">
              <div className="result-header">
                <div className="result-alert-icon">⚠️</div>
                <div>
                  <h2 className="result-title">SOCIAL ENGINEERING BREACH DETECTED</h2>
                  <div className="result-sub">The attacker manipulated human cognitive biases to bypass defenses.</div>
                </div>
              </div>

              <VisualNovelScene
                speaker="director"
                leftChar="director"
                rightChar="agent"
                expression="warning"
                eyebrow="DIRECTOR KOVACS // INCIDENT REVIEW"
                text="Detective Tyler — you lost this perimeter. The social engineer counted on a split-second of polite hesitation or curiosity.\n\nWhether it's a stranger asking you to hold a secure door, an urgent phone call demanding an MFA code, or a flash drive left in the breakroom: ALWAYS verify. Re-arm your shields and inspect this sector again."
                onContinue={retryChapter}
                continueLabel="↻ RETRY INCIDENT SECTOR"
              />

              <div className="result-actions-row">
                <button className="btn btn-primary" onClick={retryChapter}>
                  ↻ RETRY SECTOR
                </button>
                <button className="btn btn-secondary-vn" onClick={goToMap}>
                  ← FACILITY RADAR
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            7. CHAPTER COMPLETE
            ============================================================ */}
        {s.screen === 'chapterComplete' && ch && (
          <div className="result-vn-modal success-theme">
            <div className="result-vn-card">
              <div className="result-header">
                <div className="result-alert-icon">🛡️</div>
                <div>
                  <h2 className="result-title">SECTOR {ch.id + 1} SECURED — ATTACK NEUTRALIZED</h2>
                  <div className="result-sub">{ch.title}: All social engineering attempts identified and blocked.</div>
                </div>
              </div>

              <VisualNovelScene
                speaker="echo"
                leftChar="agent"
                rightChar="echo"
                expression="proud"
                eyebrow="ECHO // SECTOR DEBRIEF"
                text={
                  s.mistakesThisChapter === 0
                    ? "Flawless psychological deduction, Detective! You saw right through every manipulation tactic, lookalike domain, and spoofed call without a single lapse in judgment."
                    : "Sector secured! A few close calls, but your overall vigilance held the line and prevented data exfiltration. The next sector is already signaling alerts."
                }
                onContinue={goToMap}
                continueLabel="DEPLOY TO NEXT SECTOR ▶"
              />

              <div className="stat-summary-grid">
                <div className="stat-summary-box">
                  <div className="stat-val">{s.xp}</div>
                  <div className="stat-lbl">TOTAL XP</div>
                </div>
                <div className="stat-summary-box">
                  <div className="stat-val">{s.maxStreak}</div>
                  <div className="stat-lbl">BEST STREAK</div>
                </div>
                <div className="stat-summary-box">
                  <div className="stat-val">{s.lives}/3</div>
                  <div className="stat-lbl">SHIELDS REMAINING</div>
                </div>
                <div className="stat-summary-box">
                  <div className="stat-val">{s.mistakesThisChapter === 0 ? 'FLAWLESS' : `${s.mistakesThisChapter} CLOSE CALLS`}</div>
                  <div className="stat-lbl">EVALUATION</div>
                </div>
              </div>

              <div className="result-actions-row">
                <button className="btn btn-primary" onClick={goToMap}>
                  PROCEED TO NEXT SECTOR ▶
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            8. FINAL VICTORY RESULTS
            ============================================================ */}
        {s.screen === 'finalResults' && (
          <div className="result-vn-modal victory-theme">
            <div className="result-vn-card">
              <div className="result-header">
                <div className="result-alert-icon">👑</div>
                <div>
                  <h2 className="result-title">CYBEROFFICE IS FULLY SECURED</h2>
                  <div className="result-sub">All six social engineering vectors successfully countered.</div>
                </div>
              </div>

              <VisualNovelScene
                speaker="director"
                leftChar="director"
                rightChar="echo"
                expression="pleased"
                eyebrow="CYBEROFFICE COMMAND // FINAL EVALUATION"
                text="Detective Tyler — outstanding performance. You proved that security is not just about firewalls and antivirus software; it is about human vigilance.\n\nYou unmasked digital phishing, decoded deepfake vishing calls, quarantined baiting USB drops, resisted executive pretexting, and defended our physical security doors against tailgaters.\n\nYou are now a certified Social Engineering Defense Specialist."
                onContinue={restartGame}
                continueLabel="START NEW TRAINING SIMULATION ↻"
              />

              <div className="stat-summary-grid">
                <div className="stat-summary-box">
                  <div className="stat-val">{s.xp}</div>
                  <div className="stat-lbl">FINAL XP</div>
                </div>
                <div className="stat-summary-box">
                  <div className="stat-val">
                    {s.totalSeen ? Math.round((s.totalCorrect / s.totalSeen) * 100) : 100}%
                  </div>
                  <div className="stat-lbl">ACCURACY</div>
                </div>
                <div className="stat-summary-box">
                  <div className="stat-val">x{s.maxStreak}</div>
                  <div className="stat-lbl">MAX STREAK</div>
                </div>
                <div className="stat-summary-box">
                  <div className="stat-val">{s.achievements.length}</div>
                  <div className="stat-lbl">BADGES EARNED</div>
                </div>
              </div>

              <div className="result-actions-row">
                <button className="btn btn-primary" onClick={restartGame}>
                  ↻ RESTART SIMULATION
                </button>
                <button className="btn btn-secondary-vn" onClick={() => setDeckOpen(true)}>
                  🎖️ VIEW BADGE DOSSIER
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Persistent CyberDeck Phone */}
        <CyberDeck
          isOpen={deckOpen}
          onClose={() => setDeckOpen(false)}
          stats={{
            xp: s.xp,
            level: Math.floor(s.xp / 200) + 1,
            lives: s.lives,
            streak: s.maxStreak,
            cleared: s.chaptersDone.length,
            badges: s.achievements
          }}
          onNavigateSector={(target) => {
            if (target === 'map') goToMap()
          }}
          onOpenInbox={() => {
            if (s.screen !== 'game') {
              enterChapter(s.chapterUnlocked)
            }
          }}
        />
      </SceneBackground>
    </div>
  )
}
