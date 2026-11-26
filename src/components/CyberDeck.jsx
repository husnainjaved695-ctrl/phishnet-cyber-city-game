// The CyberDeck: In-Game CyberPhone Interface
// Summertime Saga Smartphone inspired mechanic tailored for CYBEROFFICE Social Engineering Investigation

import { useState } from 'react'
import { audio } from '../game/audio.js'

export const CYBERPEDIA_TOPICS = [
  {
    id: 'phishing_smishing',
    title: 'Phishing & Smishing (Digital Messages)',
    badge: 'VECTOR 1',
    threat: 'LOW',
    desc: 'Deceptive emails and SMS messages designed to create panic or excitement (fake invoices, account suspensions, parcel delivery fees) to harvest credentials or install malware.',
    tells: [
      'Lookalike sender domains with typos (e.g., paypa1.com, microsft.com).',
      'Artificial countdowns forcing hasty decisions (e.g., "Suspended in 24 hours").',
      'Generic greetings instead of your verified employee name.',
      'Demands for payment via non-traceable gift cards or external portals.'
    ]
  },
  {
    id: 'vishing',
    title: 'Vishing & AI Deepfakes (Voice Calls)',
    badge: 'VECTOR 2',
    threat: 'MEDIUM',
    desc: 'Telephone social engineering where attackers spoof caller IDs to impersonate IT support, banks, or executive leadership. May employ real-time generative AI voice clones.',
    tells: [
      'Caller demands that you read back a 6-digit MFA one-time passcode over the phone.',
      'Urgent requests claiming your VPN or account will be deactivated in 30 seconds.',
      'Caller discourages phone callbacks through official company directories.',
      'Deepfake audio artifacts: robotic inflection cadence, unnatural pauses, or background noise mismatch.'
    ]
  },
  {
    id: 'baiting',
    title: 'Baiting & USB Drops (Physical Traps)',
    badge: 'VECTOR 3',
    threat: 'HIGH',
    desc: 'Leaving infected physical media (flash drives, QR flyer stickers, free software downloads) in public office areas like breakrooms, parking lots, and elevators to exploit human curiosity.',
    tells: [
      'Unattended USB flash drives with sensational labels like "Confidential Salaries" or "Layoff List".',
      'Flyers in elevators promising free Starbucks cards or wellness perks via QR code scan.',
      'Hardware programmed as BadUSB (Human Interface Device) that injects keystroke payloads in seconds.',
      'Golden Rule: NEVER insert unknown found media into any computer!'
    ]
  },
  {
    id: 'pretexting',
    title: 'Pretexting & BEC (Fabricated Personas)',
    badge: 'VECTOR 4',
    threat: 'HIGH',
    desc: 'Inventing an elaborate persona (government auditor, external legal counsel, or CEO) to intimidate or persuade employees into disclosing confidential information or wiring funds.',
    tells: [
      'Pretexts of regulatory audits demanding unredacted employee SSNs and payroll spreadsheets.',
      'Business Email Compromise (BEC): CEO requesting urgent confidential gift cards before boarding a flight.',
      'Severe threats of legal or financial penalties designed to bypass standard approvals.',
      'Protocol mandate: Always perform out-of-band identity verification before releasing sensitive data.'
    ]
  },
  {
    id: 'tailgating',
    title: 'Tailgating & Piggybacking (Physical Doors)',
    badge: 'VECTOR 5',
    threat: 'CRITICAL',
    desc: 'Following an authorized person through a secure badge-access door or turnstile without scanning valid credentials, often exploiting politeness or holding heavy objects.',
    tells: [
      'A person carrying coffee or heavy packages asking you to hold the RFID security door.',
      'Strangers claiming "I forgot my badge on my desk" asking to slide in behind you.',
      'Fake delivery or HVAC uniforms lacking official building visitor badges.',
      'Compliance rule: "One Badge, One Entry" — never allow unbadged individuals to follow you through.'
    ]
  },
  {
    id: 'supply_chain',
    title: 'Supply Chain & Watering Hole (Vendor Fraud)',
    badge: 'VECTOR 6',
    threat: 'CRITICAL',
    desc: 'Targeting trusted third-party contractors and vendors. Attackers intercept invoice email threads to swap bank wire IBANs, or compromise websites office staff visit regularly.',
    tells: [
      'Sudden change of vendor bank account details with an "ongoing audit" pretext.',
      'Beneficiary bank account located in a foreign jurisdiction unrelated to vendor headquarters.',
      'Illicit OAuth consent apps requesting full "Read and send all emails" tenant permissions.',
      'Mandatory secondary phone callback to the vendor\'s verified number before executing wire transfers.'
    ]
  }
]

export default function CyberDeck({
  isOpen,
  onClose,
  stats = { xp: 0, level: 1, lives: 3, streak: 0, cleared: 0, badges: [] },
  onNavigateSector,
  onOpenInbox,
  onOpenLeaderboard,
  onOpenDrill,
  onOpenCert
}) {
  const [activeApp, setActiveApp] = useState('home') // home | messages | cyberpedia | forensics | dossier | music
  const [activeChat, setActiveChat] = useState('echo')
  const [activeTopic, setActiveTopic] = useState('phishing_smishing')
  const [testUrl, setTestUrl] = useState('')
  const [scanResult, setScanResult] = useState(null)
  const [bgMusicTrack, setBgMusicTrack] = useState('cyber_noir')

  if (!isOpen) return null

  function handleScanUrl() {
    audio.click()
    if (!testUrl.trim()) return

    const lower = testUrl.toLowerCase()
    let isPhish = false
    let reason = 'Domain matches legitimate corporate registry.'

    if (
      lower.includes('paypa1') ||
      lower.includes('microsft') ||
      lower.includes('netflix-billing') ||
      lower.includes('restore-echo') ||
      lower.includes('sec-regulations') ||
      lower.includes('chase-mobile-sec') ||
      lower.includes('.xyz') ||
      lower.includes('.biz') ||
      lower.includes('verify-now') ||
      lower.includes('-security-')
    ) {
      isPhish = true
      reason = 'SOCIAL ENGINEERING DETECTED: Typo-squatted brand token or credential harvest endpoint signature.'
    }

    setScanResult({
      url: testUrl,
      verdict: isPhish ? 'MALICIOUS SOCIAL ENGINEERING' : 'PROBABLE SAFE',
      status: isPhish ? 'danger' : 'safe',
      reason
    })
  }

  function handleTrackSelect(tKey) {
    audio.click()
    setBgMusicTrack(tKey)
    audio.setTrack(tKey)
  }

  return (
    <div className="cyberdeck-overlay" onClick={onClose}>
      <div className="cyberdeck-chassis" onClick={(e) => e.stopPropagation()}>
        {/* Device Status Bar */}
        <div className="deck-status-bar">
          <div className="deck-status-left">
            <span className="deck-carrier">CYBEROFFICE 5G</span>
            <span className="deck-ip">10.240.0.88</span>
          </div>
          <div className="deck-status-center">
            <span className="deck-clock">2041.11.10 · 21:30</span>
          </div>
          <div className="deck-status-right">
            <span className="deck-battery">⚡ 96%</span>
            <button className="deck-close-btn" onClick={onClose} title="Close CyberDeck">✕</button>
          </div>
        </div>

        {/* Screen Header */}
        <div className="deck-screen-header">
          <div className="deck-device-title">CYBEROFFICE DECK // V4.2</div>
          <div className="deck-breadcrumbs">
            {activeApp === 'home' && 'HOME // APPLICATION GRID'}
            {activeApp === 'messages' && 'COMMS // SECURE INTELLIGENCE CHANNELS'}
            {activeApp === 'cyberpedia' && 'CYBERPEDIA // SOCIAL ENGINEERING ENCYCLOPEDIA'}
            {activeApp === 'forensics' && 'FORENSICS TOOLKIT // URL & PAYLOAD DETONATOR'}
            {activeApp === 'music' && 'SOUNDTRACK // CYBERPUNK SYNTHWAVE AUDIO'}
            {activeApp === 'dossier' && 'AGENT DOSSIER & SECURITY BADGES'}
          </div>
        </div>

        {/* ============================================================
            MAIN APP DISPLAY AREA
            ============================================================ */}
        <div className="deck-screen-body">

          {/* HOME SCREEN APP GRID */}
          {activeApp === 'home' && (
            <div className="deck-home-grid">
              <div
                className="deck-app-icon app-inbox"
                onClick={() => {
                  audio.click()
                  onClose()
                  if (onOpenInbox) onOpenInbox()
                }}
              >
                <div className="app-icon-glyph">📁</div>
                <div className="app-icon-label">Active Incidents</div>
                <span className="app-badge-pill">LIVE</span>
              </div>

              <div
                className="deck-app-icon app-messages"
                onClick={() => {
                  audio.click()
                  setActiveApp('messages')
                }}
              >
                <div className="app-icon-glyph">💬</div>
                <div className="app-icon-label">Security Comms</div>
                <span className="app-badge-pill">3 NEW</span>
              </div>

              <div
                className="deck-app-icon app-cyberpedia"
                onClick={() => {
                  audio.click()
                  setActiveApp('cyberpedia')
                }}
              >
                <div className="app-icon-glyph">📚</div>
                <div className="app-icon-label">Cyberpedia</div>
              </div>

              <div
                className="deck-app-icon app-forensics"
                onClick={() => {
                  audio.click()
                  setActiveApp('forensics')
                }}
              >
                <div className="app-icon-glyph">🔬</div>
                <div className="app-icon-label">Forensics Lab</div>
              </div>

              <div
                className="deck-app-icon app-music"
                onClick={() => {
                  audio.click()
                  setActiveApp('music')
                }}
              >
                <div className="app-icon-glyph">🎵</div>
                <div className="app-icon-label">Soundtrack</div>
              </div>

              <div
                className="deck-app-icon app-leaderboard"
                onClick={() => {
                  audio.click()
                  onClose()
                  if (onOpenLeaderboard) onOpenLeaderboard()
                }}
              >
                <div className="app-icon-glyph">🏆</div>
                <div className="app-icon-label">Leaderboard</div>
              </div>

              <div
                className="deck-app-icon app-drill"
                onClick={() => {
                  audio.click()
                  onClose()
                  if (onOpenDrill) onOpenDrill()
                }}
              >
                <div className="app-icon-glyph">⚡</div>
                <div className="app-icon-label">Speed Drill</div>
                <span className="app-badge-pill">10s</span>
              </div>

              <div
                className="deck-app-icon app-cert"
                onClick={() => {
                  audio.click()
                  onClose()
                  if (onOpenCert) onOpenCert()
                }}
              >
                <div className="app-icon-glyph">📜</div>
                <div className="app-icon-label">Certificate</div>
              </div>

              <div
                className="deck-app-icon app-dossier"
                onClick={() => {
                  audio.click()
                  setActiveApp('dossier')
                }}
              >
                <div className="app-icon-glyph">🎖️</div>
                <div className="app-icon-label">Dossier</div>
              </div>
            </div>
          )}

          {/* CYBER SOUNDTRACK APP */}
          {activeApp === 'music' && (
            <div className="deck-music-app">
              <div className="music-app-title">⚡ CYBERPUNK PROCEDURAL SOUNDTRACK</div>
              <p className="music-app-desc">
                Choose dynamic electronic background music tailored for cyber investigation:
              </p>

              <div className="music-tracks-list">
                <div
                  className={`track-card ${bgMusicTrack === 'cyber_noir' ? 'active' : ''}`}
                  onClick={() => handleTrackSelect('cyber_noir')}
                >
                  <div className="track-icon">🕶️</div>
                  <div className="track-info">
                    <div className="t-name">Cyber-Noir (Detective Theme)</div>
                    <div className="t-tempo">108 BPM · Moody synth arpeggios & deep electro bass</div>
                  </div>
                  {bgMusicTrack === 'cyber_noir' && <span className="track-playing-pill">PLAYING</span>}
                </div>

                <div
                  className={`track-card ${bgMusicTrack === 'neon_pulse' ? 'active' : ''}`}
                  onClick={() => handleTrackSelect('neon_pulse')}
                >
                  <div className="track-icon">🌆</div>
                  <div className="track-info">
                    <div className="t-name">Neon Pulse (Synthwave Beat)</div>
                    <div className="t-tempo">122 BPM · Driving cyber kick & rhythmic pulse</div>
                  </div>
                  {bgMusicTrack === 'neon_pulse' && <span className="track-playing-pill">PLAYING</span>}
                </div>

                <div
                  className={`track-card ${bgMusicTrack === 'matrix_lockdown' ? 'active' : ''}`}
                  onClick={() => handleTrackSelect('matrix_lockdown')}
                >
                  <div className="track-icon">🚨</div>
                  <div className="track-info">
                    <div className="t-name">Matrix Lockdown (High Tension)</div>
                    <div className="t-tempo">116 BPM · Sub-bass drone & alarm cadence</div>
                  </div>
                  {bgMusicTrack === 'matrix_lockdown' && <span className="track-playing-pill">PLAYING</span>}
                </div>
              </div>

              <div className="music-vol-controls">
                <button
                  className="btn btn-secondary-vn btn-sm"
                  onClick={() => audio.toggleMute()}
                >
                  {audio.isMuted() ? '🔊 Unmute Audio' : '🔇 Mute Audio'}
                </button>
              </div>
            </div>
          )}

          {/* SECURE COMMS APP */}
          {activeApp === 'messages' && (
            <div className="deck-messages-app">
              <div className="deck-chat-tabs">
                <button
                  className={`chat-tab ${activeChat === 'echo' ? 'active' : ''}`}
                  onClick={() => setActiveChat('echo')}
                >
                  🔵 ECHO
                </button>
                <button
                  className={`chat-tab ${activeChat === 'kovacs' ? 'active' : ''}`}
                  onClick={() => setActiveChat('kovacs')}
                >
                  🟡 DIR. KOVACS
                </button>
                <button
                  className={`chat-tab ${activeChat === 'informant' ? 'active' : ''}`}
                  onClick={() => setActiveChat('informant')}
                >
                  🟣 ZERO-DAY (Informant)
                </button>
              </div>

              <div className="deck-chat-scroll">
                {activeChat === 'echo' && (
                  <div className="chat-thread">
                    <div className="chat-bubble incoming">
                      <div className="chat-sender">ECHO // AI PARTNER</div>
                      <div className="chat-text">
                        "Detective, we're seeing multi-channel social engineering across CYBEROFFICE. Attackers send a phishing email, and 5 minutes later follow up with a phone call claiming to be IT verifying the reset. Don't fall for multi-touch deception."
                      </div>
                      <div className="chat-time">21:20 UTC</div>
                    </div>
                    <div className="chat-bubble outgoing">
                      <div className="chat-sender">YOU (Agent Tyler)</div>
                      <div className="chat-text">
                        "Understood. Security guards also reported flash drives left in the 2nd floor breakroom. I have the hardware sandboxed."
                      </div>
                      <div className="chat-time">21:22 UTC</div>
                    </div>
                  </div>
                )}

                {activeChat === 'kovacs' && (
                  <div className="chat-thread">
                    <div className="chat-bubble incoming">
                      <div className="chat-sender">DIRECTOR KOVACS // CCDU</div>
                      <div className="chat-text">
                        "Tyler, remind every employee on your floor: NO ONE enters secure doors without their own individual badge scan. If someone asks you to hold the door because their hands are full of catering boxes, direct them to reception. No exceptions."
                      </div>
                      <div className="chat-time">21:10 UTC</div>
                    </div>
                  </div>
                )}

                {activeChat === 'informant' && (
                  <div className="chat-thread">
                    <div className="chat-bubble incoming informant">
                      <div className="chat-sender">ZERO-DAY // INFORMANT</div>
                      <div className="chat-text">
                        "The Shoal is testing AI voice cloning models against your accounting department right now. They downloaded audio from your CEO's keynote in Singapore. Warn accounts payable: verbal confirmation on wires must be done via a known phone callback, not whatever number called them."
                      </div>
                      <div className="chat-time">20:55 UTC</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* FORENSICS TOOLKIT APP */}
          {activeApp === 'forensics' && (
            <div className="deck-forensics-app">
              <div className="forensics-title">🔗 URL & DOMAIN REPUTATION LOOKUP</div>
              <p className="forensics-intro">
                Paste any suspect link or domain below to run our CYBEROFFICE threat verification lookup:
              </p>
              <div className="forensics-input-row">
                <input
                  type="text"
                  placeholder="e.g. https://paypa1-security.com/verify"
                  value={testUrl}
                  onChange={(e) => setTestUrl(e.target.value)}
                  className="forensics-input"
                />
                <button className="btn btn-primary btn-sm" onClick={handleScanUrl}>
                  SCAN DOMAIN
                </button>
              </div>

              {scanResult && (
                <div className={`forensics-result-box ${scanResult.status}`}>
                  <div className="result-badge">{scanResult.verdict}</div>
                  <div className="result-target">Target: <code>{scanResult.url}</code></div>
                  <div className="result-reason">{scanResult.reason}</div>
                </div>
              )}

              <div className="forensics-quick-samples">
                <div className="quick-label">Test known attack tokens:</div>
                <div className="quick-tags">
                  <span className="sample-tag" onClick={() => setTestUrl('paypa1-security.com/verify')}>paypa1-security.com</span>
                  <span className="sample-tag" onClick={() => setTestUrl('chase-mobile-sec.com/card')}>chase-mobile-sec.com</span>
                  <span className="sample-tag" onClick={() => setTestUrl('sec-regulations-portal.org')}>sec-regulations.org</span>
                </div>
              </div>
            </div>
          )}

          {/* CYBERPEDIA APP */}
          {activeApp === 'cyberpedia' && (
            <div className="deck-cyberpedia-app">
              <div className="cyberpedia-sidebar">
                {CYBERPEDIA_TOPICS.map((topic) => (
                  <button
                    key={topic.id}
                    className={`topic-btn ${activeTopic === topic.id ? 'active' : ''}`}
                    onClick={() => setActiveTopic(topic.id)}
                  >
                    <div className="topic-threat-indicator" data-threat={topic.threat} />
                    <div className="topic-btn-title">{topic.title}</div>
                  </button>
                ))}
              </div>
              <div className="cyberpedia-content">
                {(() => {
                  const t = CYBERPEDIA_TOPICS.find((x) => x.id === activeTopic) || CYBERPEDIA_TOPICS[0]
                  return (
                    <div className="topic-detail">
                      <div className="topic-header">
                        <span className="topic-badge">{t.badge}</span>
                        <span className={`topic-threat threat-${t.threat}`}>THREAT: {t.threat}</span>
                      </div>
                      <h3 className="topic-name">{t.title}</h3>
                      <p className="topic-desc">{t.desc}</p>
                      <div className="topic-tells-box">
                        <div className="tells-heading">FORENSIC & PSYCHOLOGICAL TELLS:</div>
                        <ul>
                          {t.tells.map((tell, i) => (
                            <li key={i}>{tell}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )
                })()}
              </div>
            </div>
          )}

          {/* DOSSIER & BADGES APP */}
          {activeApp === 'dossier' && (
            <div className="deck-dossier-app">
              <div className="dossier-card">
                <div className="dossier-badge-avatar">🛡️</div>
                <div className="dossier-info">
                  <div className="dossier-name">DETECTIVE TYLER</div>
                  <div className="dossier-role">CYBEROFFICE DEFENDER · BADGE #7741</div>
                  <div className="dossier-stats-row">
                    <span className="stat-pill">LEVEL {stats.level}</span>
                    <span className="stat-pill">XP: {stats.xp}</span>
                    <span className="stat-pill">SHIELDS: {stats.lives}/3</span>
                    <span className="stat-pill">BEST STREAK: x{stats.streak}</span>
                  </div>
                </div>
              </div>

              <div className="dossier-badges-section">
                <div className="section-title">◈ SOCIAL ENGINEERING COMMENDATIONS</div>
                <div className="dossier-badge-grid">
                  <div className={`badge-item ${stats.badges.includes('rookieDone') ? 'unlocked' : 'locked'}`}>
                    <div className="badge-icon">✉️</div>
                    <div className="badge-name">Inbox Guardian</div>
                    <div className="badge-desc">Cleared Phishing & Smishing</div>
                  </div>
                  <div className={`badge-item ${stats.badges.includes('sharpEye') ? 'unlocked' : 'locked'}`}>
                    <div className="badge-icon">👁️</div>
                    <div className="badge-name">Sharp Eye</div>
                    <div className="badge-desc">5 Correct Streak</div>
                  </div>
                  <div className={`badge-item ${stats.badges.includes('whaleHunter') ? 'unlocked' : 'locked'}`}>
                    <div className="badge-icon">📞</div>
                    <div className="badge-name">Voice Defender</div>
                    <div className="badge-desc">Unmasked Vishing & Deepfakes</div>
                  </div>
                  <div className={`badge-item ${stats.badges.includes('citySaver') ? 'unlocked' : 'locked'}`}>
                    <div className="badge-icon">👑</div>
                    <div className="badge-name">Office Protector</div>
                    <div className="badge-desc">Secured CyberOffice Fully</div>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Device Bottom Home Bar */}
        <div className="deck-bottom-bar">
          <button
            className={`deck-nav-btn ${activeApp === 'home' ? 'active' : ''}`}
            onClick={() => {
              audio.click()
              setActiveApp('home')
            }}
          >
            🏠 HOME
          </button>
          <button
            className={`deck-nav-btn ${activeApp === 'cyberpedia' ? 'active' : ''}`}
            onClick={() => {
              audio.click()
              setActiveApp('cyberpedia')
            }}
          >
            📚 CYBERPEDIA
          </button>
          <button
            className={`deck-nav-btn ${activeApp === 'music' ? 'active' : ''}`}
            onClick={() => {
              audio.click()
              setActiveApp('music')
            }}
          >
            🎵 MUSIC
          </button>
          <button
            className={`deck-nav-btn ${activeApp === 'forensics' ? 'active' : ''}`}
            onClick={() => {
              audio.click()
              setActiveApp('forensics')
            }}
          >
            🔬 FORENSICS
          </button>
          <button
            className={`deck-nav-btn ${activeApp === 'messages' ? 'active' : ''}`}
            onClick={() => {
              audio.click()
              setActiveApp('messages')
            }}
          >
            💬 COMMS
          </button>
        </div>
      </div>
    </div>
  )
}
