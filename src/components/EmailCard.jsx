// Enhanced Multi-Vector Case Intercept Card for CYBEROFFICE
// Supports: Email, SMS, Vishing (Voice Calls), USB Drops (Baiting), and Tailgating (Physical Access)

import { useState } from 'react'
import { audio } from '../game/audio.js'

export default function EmailCard({
  email,
  answered,
  correct,
  onAnswer,
  onNext,
  chapter
}) {
  const [activeTab, setActiveTab] = useState('intercept') // intercept | headers | links | forensic
  const [isPlayingAudio, setIsPlayingAudio] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const isPhishing = email.answer === 'phishing'
  const label = isPhishing ? 'MALICIOUS SOCIAL ENGINEERING' : 'SAFE / LEGITIMATE'
  const interceptType = email.type || 'email'

  function handleToggleHint() {
    audio.click()
    audio.echoOnline()
    setShowHint((prev) => !prev)
  }

  function handlePlayVoiceDemo() {
    audio.click()
    setIsPlayingAudio(true)
    audio.vishingRing()
    setTimeout(() => {
      audio.incomingTransmission()
      setIsPlayingAudio(false)
    }, 2400)
  }

  return (
    <div className="email-scene forensic-workspace">
      {/* Forensic Inspection Toolbar */}
      <div className="forensic-tool-tabs">
        <button
          className={`f-tab ${activeTab === 'intercept' ? 'active' : ''}`}
          onClick={() => {
            audio.click()
            setActiveTab('intercept')
          }}
        >
          {interceptType === 'phone_call' && '📞 Voice Call Intercept'}
          {interceptType === 'usb_drop' && '💾 Physical Media Inspection'}
          {interceptType === 'physical_tailgate' && '🚪 Physical Access Intercept'}
          {interceptType === 'sms' && '📱 Mobile SMS Intercept'}
          {interceptType === 'qr_drop' && '📷 Physical QR Flyer'}
          {interceptType === 'email' && '✉️ Intercepted Message'}
        </button>

        {/* Cryptographic Headers / Protocol Telemetry */}
        <button
          className={`f-tab ${activeTab === 'headers' ? 'active' : ''}`}
          onClick={() => {
            audio.click()
            setActiveTab('headers')
          }}
        >
          🔍 {interceptType === 'phone_call' ? 'Caller ID & VoIP Origin' : interceptType === 'usb_drop' ? 'Hardware VID/PID' : 'Protocol Headers'}
          {email.headers && <span className="tab-pill">RAW</span>}
        </button>

        {/* URL / Link Sandbox */}
        {email.links && email.links.length > 0 && (
          <button
            className={`f-tab ${activeTab === 'links' ? 'active' : ''}`}
            onClick={() => {
              audio.click()
              setActiveTab('links')
            }}
          >
            🔗 URL Sandbox ({email.links.length})
          </button>
        )}

        {/* Attachment / Hardware / Audio X-Ray Scanner */}
        {(email.attachment || email.vishingMeta) && (
          <button
            className={`f-tab ${activeTab === 'forensic' ? 'active' : ''}`}
            onClick={() => {
              audio.click()
              setActiveTab('forensic')
            }}
          >
            🧪 Forensic X-Ray Detonator
          </button>
        )}
      </div>

      {/* Main Investigation Workspace */}
      <div className={`email-card ${answered ? '' : 'scanning'}`}>
        {!answered && <div className="scan-overlay" />}

        {/* ================= TAB 1: INTERCEPT VIEW ================= */}
        {activeTab === 'intercept' && (
          <>
            <div className="email-head">
              <div className="email-row">
                <span className="email-label">SOURCE:</span>
                <span className="email-sender-val">{email.from}</span>
              </div>
              <div className="email-row">
                <span className="email-label">TARGET:</span>
                <span className="email-to-val">Tyler &lt;t.agent@cyberoffice-corp.com&gt; [Employee ID #7741]</span>
              </div>
              <div className="email-row email-subject-row">
                <span className="email-label">INCIDENT:</span>
                <span className="email-subject">{email.subject}</span>
              </div>
              {email.attackType && (
                <div className="email-threat-tag">
                  <span className="threat-tag-icon">⚠️</span>
                  <span>VECTOR CATEGORY: {email.attackType}</span>
                </div>
              )}
            </div>

            {/* Special Vishing / Voice Player UI */}
            {interceptType === 'phone_call' && (
              <div className="vishing-audio-player-box">
                <div className="vishing-player-header">
                  <span className="vishing-pulse-dot" />
                  <span className="vishing-label">TELEPHONE VOICE RECORDING PLAYBACK</span>
                  <span className="vishing-time">00:42 / 01:15</span>
                </div>

                <div className="vishing-waveform-bar">
                  {Array.from({ length: 32 }, (_, i) => (
                    <div
                      key={i}
                      className={`wave-col ${isPlayingAudio ? 'animating' : ''}`}
                      style={{
                        height: `${20 + Math.sin(i * 0.7) * 45 + ((i % 5) * 8)}%`,
                        animationDelay: `${i * 0.05}s`
                      }}
                    />
                  ))}
                </div>

                <div className="vishing-controls-row">
                  <button className="btn btn-sm btn-play-audio" onClick={handlePlayVoiceDemo}>
                    {isPlayingAudio ? '⏹ PLAYING...' : '▶ LISTEN TO CALL AUDIO'}
                  </button>
                  <span className="vishing-acoustic-badge">
                    {email.vishingMeta?.acousticScore || 'Voice Spectral Check: Ready'}
                  </span>
                </div>
              </div>
            )}

            {/* Special USB Drop Physical Preview */}
            {interceptType === 'usb_drop' && (
              <div className="usb-hardware-preview-box">
                <div className="usb-icon-big">💾</div>
                <div className="usb-info-text">
                  <div className="usb-label-found">PHYSICAL OBJECT FOUND UNATTENDED</div>
                  <div className="usb-sub-found">Hardware inspection required before any physical insertion!</div>
                </div>
              </div>
            )}

            <div className="email-body">
              {email.body.split('\n').map((line, i) => (
                <span key={i}>
                  {line}
                  <br />
                </span>
              ))}

              {/* Embedded Links */}
              {email.links && email.links.length > 0 && (
                <div className="embedded-links-preview">
                  <div className="embedded-label">EMBEDDED HYPERLINKS IN INCIDENT:</div>
                  {email.links.map((link, idx) => (
                    <div
                      key={idx}
                      className="inspectable-link-row"
                      onClick={() => setActiveTab('links')}
                    >
                      <span className="link-anchor-text">🔗 {link.text}</span>
                      <span className="link-inspect-hint">Click to sandbox inspect</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Embedded Attachment */}
              {email.attachment && (
                <div
                  className="embedded-attachment-box"
                  onClick={() => {
                    audio.click()
                    setActiveTab('forensic')
                  }}
                >
                  <div className="att-icon">📎</div>
                  <div className="att-details">
                    <div className="att-name">{email.attachment.name}</div>
                    <div className="att-type">{email.attachment.type}</div>
                  </div>
                  <button className="att-scan-btn">X-RAY DETONATE ▶</button>
                </div>
              )}
            </div>
          </>
        )}

        {/* ================= TAB 2: PROTOCOL HEADERS ================= */}
        {activeTab === 'headers' && (
          <div className="headers-inspector-pane">
            <div className="inspector-head">
              <span className="inspector-title">◈ PROTOCOL / HARDWARE LAYER TELEMETRY</span>
              <span className="inspector-subtitle">Authentication & Origin Validation</span>
            </div>

            <div className="headers-table">
              {email.headers?.returnPath && (
                <div className="h-row">
                  <span className="h-key">Return-Path:</span>
                  <code className="h-val">{email.headers.returnPath}</code>
                </div>
              )}
              <div className="h-row">
                <span className="h-key">Originating Network Node:</span>
                <code className="h-val">{email.headers?.originIp || 'Unknown Gateway'}</code>
              </div>
              <div className="h-row">
                <span className="h-key">SPF Authentication:</span>
                <span className={`h-val-badge ${email.headers?.spf?.includes('PASS') ? 'pass' : 'fail'}`}>
                  {email.headers?.spf || 'FAIL (SPF Record Not Authenticated)'}
                </span>
              </div>
              <div className="h-row">
                <span className="h-key">DKIM Cryptographic Signature:</span>
                <span className={`h-val-badge ${email.headers?.dkim?.includes('PASS') ? 'pass' : 'fail'}`}>
                  {email.headers?.dkim || 'NONE (Digital Signature Missing)'}
                </span>
              </div>
              <div className="h-row">
                <span className="h-key">DMARC Policy Enforcement:</span>
                <span className={`h-val-badge ${email.headers?.dmarc?.includes('PASS') ? 'pass' : 'fail'}`}>
                  {email.headers?.dmarc || 'FAIL (Policy Reject / Alignment Error)'}
                </span>
              </div>
            </div>

            <div className="headers-tip-box">
              💡 <strong>Social Engineering Principle:</strong> Attackers frequently manipulate display headers, caller ID tags, and visitor uniforms. The underlying cryptographic headers and origin IP cannot be forged.
            </div>
          </div>
        )}

        {/* ================= TAB 3: URL SANDBOX ================= */}
        {activeTab === 'links' && (
          <div className="links-inspector-pane">
            <div className="inspector-head">
              <span className="inspector-title">🔗 URL SANDBOX & REDIRECT TRACER</span>
              <span className="inspector-subtitle">Unmasking Hidden Destinations</span>
            </div>

            <div className="links-list">
              {email.links?.map((link, idx) => (
                <div key={idx} className={`link-detonation-card ${link.isSuspicious ? 'suspicious' : 'clean'}`}>
                  <div className="link-displayed">
                    <span className="ld-label">Visible Anchor Text:</span>
                    <strong>{link.text}</strong>
                  </div>
                  <div className="link-actual">
                    <span className="ld-label">Actual Resolved Destination:</span>
                    <code>{link.destination}</code>
                  </div>
                  <div className="link-verdict-badge">
                    {link.isSuspicious
                      ? '⚠️ SUSPICIOUS: Endpoint leads to external credential harvester or lookalike domain.'
                      : '✅ VERIFIED: Destination matches authentic corporate infrastructure.'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 4: FORENSIC DETONATOR ================= */}
        {activeTab === 'forensic' && (
          <div className="attachment-inspector-pane">
            <div className="inspector-head">
              <span className="inspector-title">🧪 FORENSIC SANDBOX & ACOUSTIC ANALYZER</span>
              <span className="inspector-subtitle">Isolated VM & Spectral Verification</span>
            </div>

            {/* Vishing Audio Analysis */}
            {email.vishingMeta && (
              <div className="vishing-forensic-report">
                <div className="v-row">
                  <span className="v-key">Claimed Identity:</span>
                  <span className="v-val">{email.vishingMeta.callerName}</span>
                </div>
                <div className="v-row">
                  <span className="v-key">Reported PBX Line:</span>
                  <span className="v-val">{email.vishingMeta.spoofedNumber}</span>
                </div>
                <div className="v-row">
                  <span className="v-key">Background Noise Signature:</span>
                  <span className="v-val">{email.vishingMeta.backgroundNoise}</span>
                </div>
                <div className="v-row">
                  <span className="v-key">Acoustic Analysis Verdict:</span>
                  <span className="v-val highlight">{email.vishingMeta.acousticScore}</span>
                </div>
              </div>
            )}

            {/* File / Hardware Attachment Scan */}
            {email.attachment && (
              <div className="sandbox-detonation-card">
                <div className="file-info-header">
                  <div className="file-icon">📦</div>
                  <div>
                    <div className="file-name">{email.attachment.name}</div>
                    <div className="file-type">{email.attachment.type}</div>
                  </div>
                </div>

                <div className="sandbox-log">
                  <div className="log-line">0.00s: Loading payload into isolated virtual container...</div>
                  <div className="log-line">0.18s: Running static entropy and structural bytecode analysis...</div>
                  <div className="log-line highlight">
                    0.41s: {email.attachment.sandboxScan}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= ECHO TACTICAL CLUE BANNER ================= */}
        {showHint && (
          <div className="echo-tactical-clue-box">
            <div className="clue-header">
              <span className="clue-icon">🔵</span>
              <span className="clue-title">ECHO // TACTICAL INVESTIGATION CLUE</span>
            </div>
            <div className="clue-text">
              {email.flags && email.flags[0] ? `“Focus your attention on this key vector tell: ${email.flags[0]}”` : '“Check the cryptographic SPF headers and inspect if the domain matches authorized infrastructure.”'}
            </div>
          </div>
        )}

        {/* ================= ACTION BUTTONS (BEFORE ANSWERING) ================= */}
        {!answered && (
          <div className="email-actions">
            <button
              className="btn btn-hint"
              onClick={handleToggleHint}
              title="Request AI Telemetry Clue from ECHO"
            >
              💡 {showHint ? 'HIDE CLUE' : 'REQUEST ECHO CLUE'}
            </button>
            <button
              className="btn btn-safe"
              onClick={() => {
                audio.click()
                onAnswer('safe')
              }}
            >
              ✅ VERIFY SAFE
            </button>
            <button
              className="btn btn-danger"
              onClick={() => {
                audio.click()
                onAnswer('phishing')
              }}
            >
              🚨 FLAG ATTACK
            </button>
          </div>
        )}
      </div>

      {/* ================= VERDICT & EVIDENCE PANEL ================= */}
      {answered && (
        <div className="verdict-wrapper">
          <div className={`verdict-panel ${correct ? 'correct' : 'wrong'}`}>
            <div className="verdict-banner">
              <span className="verdict-icon">{correct ? '✔' : '✘'}</span>
              <span className="verdict-title">
                {correct
                  ? `ATTACK NEUTRALIZED — Accurately classified as ${label}`
                  : `SECURITY BREACH LOGGED — Incident was actually ${label}`}
              </span>
            </div>

            <div className="verdict-details">
              <div className="verdict-attack-type">
                <strong>Social Engineering Vector:</strong> {email.attackType}
              </div>

              <div className="flag-list">
                <div className="flag-list-heading">
                  {correct ? '◈ Critical behavioral tells detected:' : '◈ Forensic indicators overlooked:'}
                </div>
                <ul>
                  {email.flags.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="btn-row">
            <button className="btn btn-primary btn-next-case" onClick={onNext}>
              PROCEED TO NEXT INCIDENT ▶
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
