// The CyberDeck: Point-and-Click CyberPhone Interface
// Summertime Saga Smartphone inspired mechanic tailored for Cyber Crime Investigation

import { useState } from 'react'
import { audio } from '../game/audio.js'

export const CYBERPEDIA_TOPICS = [
  {
    id: 'rookie',
    title: 'Mass Phishing & Urgency Traps',
    badge: 'ATTACK TYPE 1',
    threat: 'LOW',
    desc: 'High-volume spam blasting millions of inboxes with lottery claims, fake parcel deliveries, or account suspensions. Relies on fear or excitement to bypass rational caution.',
    tells: [
      'Unsolicited prizes or lottery notifications you never entered.',
      'Artificial countdowns (e.g., "Suspended in 24 hours").',
      'Generic greetings like "Dear Customer" instead of your name.',
      'Requests for payment via untraceable methods (gift cards, crypto).'
    ]
  },
  {
    id: 'typo',
    title: 'Typosquatting & Lookalike Domains',
    badge: 'ATTACK TYPE 2',
    threat: 'MEDIUM',
    desc: 'Attackers register domains with minor spelling variations of famous brands (e.g., microsft.com, paypa1.com, amazon-security-support.net) to fool hurried eyes.',
    tells: [
      'Omitted letters, double letters, or swapped letters (e.g. "microsft").',
      'Numbers substituting letters (e.g. "1" for "l", "0" for "o").',
      'Added hyphenated words to real names (e.g. "netflix-billing-update.com").',
      'Suspicious top-level domains (.biz, .xyz, .co instead of official .com).'
    ]
  },
  {
    id: 'spear',
    title: 'Spear Phishing & BEC (Whaling)',
    badge: 'ATTACK TYPE 3',
    threat: 'HIGH',
    desc: 'Targeted attacks using scraped intel (LinkedIn, conferences, company filings). Often impersonates the CEO or CFO requesting urgent confidential wire transfers or gift cards.',
    tells: [
      'Requests for secrecy: "Keep this strictly between us".',
      'Unreachable excuses: "I am about to board a flight, reply only via email".',
      'Mismatched reply-to header vs display name.',
      'Weaponized attachments with macros (.docm, .xlsm, .vbs).'
    ]
  },
  {
    id: 'quishing',
    title: 'Quishing (QR Codes) & Smishing',
    badge: 'ATTACK TYPE 4',
    threat: 'HIGH',
    desc: 'Embedding malicious login links inside QR codes in emails to bypass corporate text filters, or sending urgent SMS messages spoofing bank or 2FA authenticators.',
    tells: [
      'Emails asking you to scan a QR code on your phone to "verify 2FA" or "read pay stub".',
      'Bypasses desktop endpoint security by shifting the attack to unmanaged mobile devices.',
      'SMS alerts claiming sudden bank freeze with bit.ly or tinyurl shortlinks.',
      'Push bombing / MFA fatigue: dozens of 2FA authorization prompts sent at 3 AM.'
    ]
  },
  {
    id: 'supply',
    title: 'Supply Chain & Invoice Hijacking',
    badge: 'ATTACK TYPE 5',
    threat: 'CRITICAL',
    desc: 'Compromising a trusted vendor\'s email or open-source software dependency. The attacker inserts altered banking details (IBAN swap) into a legitimate ongoing invoice thread.',
    tells: [
      'Sudden change of vendor bank account details with an "auditing" excuse.',
      'Altered banking details on a PDF with no phone out-of-band confirmation.',
      'Third-party cloud OAuth apps requesting excessive permissions ("Read, write, send mail as user").',
      'Fake NPM/PyPI packages with typosquatted package names containing postinstall droppers.'
    ]
  },
  {
    id: 'aitm',
    title: 'AiTM (Adversary-in-the-Middle) & AI Voice',
    badge: 'ATTACK TYPE 6',
    threat: 'CRITICAL',
    desc: 'Next-generation attacks using reverse proxies (Evilginx) to capture session authentication cookies in real-time, bypassing traditional SMS/Authenticator 2FA completely, paired with AI voice clones.',
    tells: [
      'Real Microsoft/Google login page displayed, but URL bar reveals proxy subdomain.',
      '2FA prompt is real, but session cookies are harvested at the proxy server.',
      'Urgent voicemail or audio attachment featuring synthetic clone of your supervisor\'s voice.',
      'Attacker impersonating security internal staff or AI companions to issue "emergency restoration" links.'
    ]
  }
]

export default function CyberDeck({
  isOpen,
  onClose,
  stats = { xp: 0, level: 1, lives: 3, streak: 0, cleared: 0, badges: [] },
  onNavigateSector,
  onOpenInbox
}) {
  const [activeApp, setActiveApp] = useState('home') // home | messages | cyberpedia | forensics | dossier
  const [activeChat, setActiveChat] = useState('echo')
  const [activeTopic, setActiveTopic] = useState('rookie')
  const [testUrl, setTestUrl] = useState('')
  const [scanResult, setScanResult] = useState(null)

  if (!isOpen) return null

  function handleScanUrl() {
    audio.click()
    if (!testUrl.trim()) return

    const lower = testUrl.toLowerCase()
    let isPhish = false
    let reason = 'Domain matches legitimate verified registry.'

    if (
      lower.includes('paypa1') ||
      lower.includes('microsft') ||
      lower.includes('netflix-billing') ||
      lower.includes('restore-echo') ||
      lower.includes('.xyz') ||
      lower.includes('.biz') ||
      lower.includes('verify-now') ||
      lower.includes('-security-')
    ) {
      isPhish = true
      reason = 'THREAT DETECTED: Typo-squatted brand token or malicious credential harvester signature.'
    }

    setScanResult({
      url: testUrl,
      verdict: isPhish ? 'MALICIOUS / PHISHING' : 'PROBABLE SAFE',
      status: isPhish ? 'danger' : 'safe',
      reason
    })
  }

  return (
    <div className="cyberdeck-overlay" onClick={onClose}>
      <div className="cyberdeck-chassis" onClick={(e) => e.stopPropagation()}>
        {/* Device Status Bar */}
        <div className="deck-status-bar">
          <div className="deck-status-left">
            <span className="deck-carrier">CCDU-NET 5G</span>
            <span className="deck-ip">10.241.0.88</span>
          </div>
          <div className="deck-status-center">
            <span className="deck-clock">2041.11.06 · 18:42</span>
          </div>
          <div className="deck-status-right">
            <span className="deck-battery">⚡ 94%</span>
            <button className="deck-close-btn" onClick={onClose} title="Close CyberDeck">✕</button>
          </div>
        </div>

        {/* Screen Header */}
        <div className="deck-screen-header">
          <div className="deck-device-title">CYBERDECK // V4-MKII</div>
          <div className="deck-breadcrumbs">
            {activeApp === 'home' && 'HOME SCREEN'}
            {activeApp === 'messages' && 'COMMS // SECURE CHANNELS'}
            {activeApp === 'cyberpedia' && 'CYBERPEDIA // THREAT ENCYCLOPEDIA'}
            {activeApp === 'forensics' && 'FORENSICS TOOLKIT'}
            {activeApp === 'dossier' && 'AGENT DOSSIER & BADGES'}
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
                <div className="app-icon-glyph">📧</div>
                <div className="app-icon-label">Active Intercepts</div>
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
                <div className="app-icon-label">CCDU Comms</div>
                <span className="app-badge-pill">3 NEW</span>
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
                className="deck-app-icon app-map"
                onClick={() => {
                  audio.click()
                  onClose()
                  if (onNavigateSector) onNavigateSector('map')
                }}
              >
                <div className="app-icon-glyph">🗺️</div>
                <div className="app-icon-label">City Map</div>
              </div>

              <div
                className="deck-app-icon app-dossier"
                onClick={() => {
                  audio.click()
                  setActiveApp('dossier')
                }}
              >
                <div className="app-icon-glyph">🎖️</div>
                <div className="app-icon-label">Dossier & Badges</div>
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
                        "Agent, telemetry shows PHANTOM is rotating their spoofed certificates every 15 minutes. Remember: always inspect the Return-Path and examine the real link destinations before making your call."
                      </div>
                      <div className="chat-time">18:35 UTC</div>
                    </div>
                    <div className="chat-bubble outgoing">
                      <div className="chat-sender">YOU (Agent Tyler)</div>
                      <div className="chat-text">
                        "Understood. I noticed they've shifted toward Quishing (QR lures) in Sector 2. Text filters aren't flagging them."
                      </div>
                      <div className="chat-time">18:37 UTC</div>
                    </div>
                    <div className="chat-bubble incoming">
                      <div className="chat-sender">ECHO // AI PARTNER</div>
                      <div className="chat-text">
                        "Affirmative. When investigating QR lures, look at the underlying destination IP. Never scan unfamiliar QR codes with an unsegmented device."
                      </div>
                      <div className="chat-time">18:38 UTC</div>
                    </div>
                  </div>
                )}

                {activeChat === 'kovacs' && (
                  <div className="chat-thread">
                    <div className="chat-bubble incoming">
                      <div className="chat-sender">DIRECTOR KOVACS // CCDU</div>
                      <div className="chat-text">
                        "Tyler, good work on that Sector 1 sweep. But don't get complacent. Corporate District just reported an attempted $4M BEC wire fraud. The email had the CEO's signature down to the font."
                      </div>
                      <div className="chat-time">18:20 UTC</div>
                    </div>
                    <div className="chat-bubble incoming">
                      <div className="chat-sender">DIRECTOR KOVACS // CCDU</div>
                      <div className="chat-text">
                        "Remind our people: NO executive requests gift cards. NO wire transfers get released without an out-of-band voice confirmation. Stay on it."
                      </div>
                      <div className="chat-time">18:22 UTC</div>
                    </div>
                  </div>
                )}

                {activeChat === 'informant' && (
                  <div className="chat-thread">
                    <div className="chat-bubble incoming informant">
                      <div className="chat-sender">ZERO-DAY // UNDERGROUND</div>
                      <div className="chat-text">
                        "Word on Dark Web Alley: The Shoal is prepping an AiTM (Adversary-in-the-Middle) cluster. They aren't trying to steal passwords anymore — they're proxying the entire session to steal active session tokens. Tell your Director to enable FIDO2 hardware keys."
                      </div>
                      <div className="chat-time">18:15 UTC</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* FORENSICS TOOLKIT APP */}
          {activeApp === 'forensics' && (
            <div className="deck-forensics-app">
              <div className="forensics-title">🔗 LIVE URL REPUTATION & DOMAIN SCANNER</div>
              <p className="forensics-intro">
                Paste any suspect link or domain below to run our CCDU real-time cryptographic threat lookup:
              </p>
              <div className="forensics-input-row">
                <input
                  type="text"
                  placeholder="e.g. https://microsft-security.com/login"
                  value={testUrl}
                  onChange={(e) => setTestUrl(e.target.value)}
                  className="forensics-input"
                />
                <button className="btn btn-primary btn-sm" onClick={handleScanUrl}>
                  SCAN URL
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
                <div className="quick-label">Or test known threat signatures:</div>
                <div className="quick-tags">
                  <span className="sample-tag" onClick={() => setTestUrl('paypa1-security.com/verify')}>paypa1-security.com</span>
                  <span className="sample-tag" onClick={() => setTestUrl('github.com/settings/security')}>github.com</span>
                  <span className="sample-tag" onClick={() => setTestUrl('netflix-billing-update.xyz')}>netflix-billing-update.xyz</span>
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
                        <div className="tells-heading">KEY FORENSIC TELLS:</div>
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
                  <div className="dossier-name">AGENT TYLER</div>
                  <div className="dossier-role">CCDU CYBER INVESTIGATOR · BADGE #7741</div>
                  <div className="dossier-stats-row">
                    <span className="stat-pill">LEVEL {stats.level}</span>
                    <span className="stat-pill">XP: {stats.xp}</span>
                    <span className="stat-pill">SHIELDS: {stats.lives}/3</span>
                    <span className="stat-pill">BEST STREAK: x{stats.streak}</span>
                  </div>
                </div>
              </div>

              <div className="dossier-badges-section">
                <div className="section-title">◈ DETECTIVE COMMENDATIONS</div>
                <div className="dossier-badge-grid">
                  <div className={`badge-item ${stats.badges.includes('rookieDone') ? 'unlocked' : 'locked'}`}>
                    <div className="badge-icon">📥</div>
                    <div className="badge-name">Rookie Shield</div>
                    <div className="badge-desc">Cleared Rookie Inbox</div>
                  </div>
                  <div className={`badge-item ${stats.badges.includes('sharpEye') ? 'unlocked' : 'locked'}`}>
                    <div className="badge-icon">👁️</div>
                    <div className="badge-name">Sharp Eye</div>
                    <div className="badge-desc">5 Correct Streak</div>
                  </div>
                  <div className={`badge-item ${stats.badges.includes('whaleHunter') ? 'unlocked' : 'locked'}`}>
                    <div className="badge-icon">🎯</div>
                    <div className="badge-name">Whale Hunter</div>
                    <div className="badge-desc">Neutralized Spear Phishing</div>
                  </div>
                  <div className={`badge-item ${stats.badges.includes('citySaver') ? 'unlocked' : 'locked'}`}>
                    <div className="badge-icon">👑</div>
                    <div className="badge-name">City Guardian</div>
                    <div className="badge-desc">Defeated The Shoal</div>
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
