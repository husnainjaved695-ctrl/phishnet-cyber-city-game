// PHISHNET: Cyber City Protocol
// Full Visual Novel & Point-and-Click Detective Adventure (Summertime Saga style presentation)

import { useEffect, useRef, useState, useCallback } from 'react'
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

  // Unlock Web Audio on first gesture
  useEffect(() => {
    const unlock = () => {
      if (audioUnlocked.current) return
      audioUnlocked.current = true
      audio.startAmbient()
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

  // Play incoming alert when entering email
  useEffect(() => {
    if (s.screen === 'game') {
      setTimeout(() => audio.newEmail(), 250)
    }
  }, [s.emailIdx, s.screen])

  function pushToast(icon, text) {
    audio.achievement()
    const id = Date.now() + Math.random()
    setToasts((t) => [...t, { id, icon, text }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3400)
  }

  function grantAchievement(key, list) {
    if (list.includes(key)) return list
    const a = ACHIEVEMENTS[key] || { name: key, icon: '🏆' }
    pushToast(a.icon, `Achievement Unlocked: ${a.name}`)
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
              <div className="title-eyebrow">◈ CYBER CITY DEFENSE UNIT — FYP PROTOCOL ◈</div>
              <h1 className="title-logo-text">PHISHNET</h1>
              <div className="title-tagline">CYBER CITY PROTOCOL // 2041</div>
              <p className="title-description">
                A visual novel cyber crime investigation. Spot real-world phishing attacks, analyze cryptographic headers, and dismantle The Shoal before Cyber City goes dark.
              </p>

              <div className="title-features-strip">
                <span className="feature-pill">🔍 Real Header Forensics</span>
                <span className="feature-pill">📱 Interactive CyberDeck</span>
                <span className="feature-pill">⚔️ 6 Modern Attack Vectors</span>
              </div>

              <div className="title-cta-group">
                <button className="btn btn-mission-start" onClick={startStory}>
                  <span className="btn-glyph">▶</span>
                  <span className="btn-text-wrap">
                    <span className="btn-label-primary">START INVESTIGATION</span>
                    <span className="btn-label-sub">Begin CCDU Agent Briefing</span>
                  </span>
                </button>

                <div className="title-cta-subrow">
                  <button className="btn btn-secondary-vn" onClick={() => setS((p) => ({ ...p, screen: 'map' }))}>
                    🗺️ SECTOR RADAR
                  </button>
                  <button className="btn btn-secondary-vn" onClick={() => setDeckOpen(true)}>
                    📱 CYBERPEDIA
                  </button>
                  <button className="btn btn-secondary-vn" onClick={toggleMute}>
                    {muted ? '🔇' : '🔊'}
                  </button>
                </div>
              </div>

              <div className="title-bottom-footer">
                <span>CCDU THREAT-APEX DEFENSE SYSTEM</span>
                <span>•</span>
                <span>ACADEMIC FYP SIMULATOR</span>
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
              <button className="btn btn-sm btn-skip" onClick={goToMap}>SKIP TO MAP ▶▶</button>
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
              continueLabel={s.storyIdx < STORY_PANELS.length - 1 ? 'Next Transmission ▶' : 'Deploy to Field Map ▶'}
            />
          </div>
        )}

        {/* ============================================================
            3. INTERACTIVE CITY MAP SCREEN (Summertime Saga town map)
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
            4. CHAPTER INTRO BRIEFING (Visual Novel Briefing)
            ============================================================ */}
        {s.screen === 'chapterIntro' && ch && (
          <div className="chapter-briefing-view">
            <div className="chapter-briefing-header">
              <div className="briefing-badge">
                <span className="case-num">CASE {String(ch.id + 1).padStart(2, '0')}</span>
                <span className="case-title">{ch.title}</span>
                <span className="case-loc">📍 {ch.location}</span>
              </div>
              <div className="threat-indicator-pill" data-threat={ch.threat}>
                THREAT: {ch.threat}
              </div>
            </div>

            <VisualNovelScene
              speaker="echo"
              leftChar="agent"
              rightChar="echo"
              expression="analyzing"
              eyebrow={`CASE ${ch.id + 1} // TACTICAL BRIEFING`}
              text={ch.intro}
              onContinue={startCase}
              continueLabel="▶ OPEN INBOX — BEGIN INVESTIGATION"
            />

            <div className="briefing-back-tray">
              <button className="btn btn-secondary-vn" onClick={goToMap}>
                ← RETURN TO DISTRICT MAP
              </button>
            </div>
          </div>
        )}

        {/* ============================================================
            5. GAMEPLAY / INVESTIGATION WORKBENCH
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
                INTERCEPT {s.emailIdx + 1} <span className="sep">/</span> {ch.emails.length}
              </div>
            </div>

            {/* Forensic Workbench split: Character Assistant on side, Email card in center */}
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
                    <div className="as-name">ECHO // TELEMETRY</div>
                    <div className="as-text">
                      {s.answered
                        ? s.lastCorrect
                          ? '“Threat neutralized, Agent! Pattern logged in CCDU defense ledger.”'
                          : '“Breach confirmed! Notice where the discrepancy was hidden in the headers.”'
                        : '“Examine the Cryptographic Headers and URL Sandbox before giving your verdict.”'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Center: The Email & Forensic Inspector Card */}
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
            6. CASE FAILED (Game Over)
            ============================================================ */}
        {s.screen === 'caseFailed' && (
          <div className="result-vn-modal danger-theme">
            <div className="result-vn-card">
              <div className="result-header">
                <div className="result-alert-icon">⚠️</div>
                <div>
                  <h2 className="result-title">BREACH DETECTED — PERIMETER COMPROMISED</h2>
                  <div className="result-sub">The Shoal exploited vulnerabilities in your deduction.</div>
                </div>
              </div>

              <VisualNovelScene
                speaker="director"
                leftChar="director"
                rightChar="agent"
                expression="warning"
                eyebrow="DIRECTOR KOVACS // INCIDENT REVIEW"
                text="Agent — you lost this perimeter. The Shoal counted on one second of haste or doubt. Every great investigator has suffered close calls — what separates us from them is our ability to adapt.\n\nInspect the telltale indicators: mismatched domains, spoofed SPF headers, and urgent countdowns. Re-arm your shields and run the sector again."
                onContinue={retryChapter}
                continueLabel="↻ RETRY INVESTIGATION"
              />

              <div className="result-actions-row">
                <button className="btn btn-primary" onClick={retryChapter}>
                  ↻ RETRY SECTOR
                </button>
                <button className="btn btn-secondary-vn" onClick={goToMap}>
                  ← DISTRICT MAP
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
                  <h2 className="result-title">SECTOR {ch.id + 1} SECURED — THREAT NEUTRALIZED</h2>
                  <div className="result-sub">{ch.title}: All phishing lures intercepted.</div>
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
                    ? "Outstanding forensic deduction, Agent! Flawless streak across the entire district. The Shoal's campaign against this sector just went completely dark."
                    : "Sector secured! We held the perimeter despite a few close calls. Your evidence logging prevented widespread civilian compromise. Next sector is already under attack."
                }
                onContinue={goToMap}
                continueLabel="NEXT DISTRICT DEPLOYMENT ▶"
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
                  <div className="stat-lbl">RATING</div>
                </div>
              </div>

              <div className="result-actions-row">
                <button className="btn btn-primary" onClick={goToMap}>
                  SELECT NEXT DISTRICT ▶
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
                  <h2 className="result-title">CYBER CITY IS SECURED</h2>
                  <div className="result-sub">PHANTOM and The Shoal's Deep Hook Network have been dismantled.</div>
                </div>
              </div>

              <VisualNovelScene
                speaker="director"
                leftChar="director"
                rightChar="echo"
                expression="pleased"
                eyebrow="COMMAND CITADEL // MISSION VICTORY"
                text="Agent Tyler — on behalf of the Cyber City Defense Unit, outstanding work. You analyzed every spoofed domain, decoded weaponized QR traps, and unmasked PHANTOM's Ghost Protocol when they attempted to turn our own partner ECHO against us.\n\nYou didn't just play a simulation today — you proved that trained human deduction is the ultimate shield against cyber deception."
                onContinue={restartGame}
                continueLabel="START NEW INVESTIGATION ↻"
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
                  ↻ RESTART MISSION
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
