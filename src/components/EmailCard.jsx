// Enhanced Forensic Investigation Terminal & Email Inspection Card
// Point-and-Click forensic tools (Headers, URL Sandbox, Attachment X-Ray)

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
  const [activeTab, setActiveTab] = useState('email') // email | headers | links | attachment
  const [hoveredLink, setHoveredLink] = useState(null)
  const isPhishing = email.answer === 'phishing'
  const label = isPhishing ? 'PHISHING' : 'SAFE'

  return (
    <div className="email-scene forensic-workspace">
      {/* Forensic Inspection Toolbar */}
      <div className="forensic-tool-tabs">
        <button
          className={`f-tab ${activeTab === 'email' ? 'active' : ''}`}
          onClick={() => {
            audio.click()
            setActiveTab('email')
          }}
        >
          ✉️ Intercepted Message
        </button>

        <button
          className={`f-tab ${activeTab === 'headers' ? 'active' : ''}`}
          onClick={() => {
            audio.click()
            setActiveTab('headers')
          }}
        >
          🔍 Cryptographic Headers
          {email.headers && <span className="tab-pill">RAW</span>}
        </button>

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

        {email.attachment && (
          <button
            className={`f-tab ${activeTab === 'attachment' ? 'active' : ''}`}
            onClick={() => {
              audio.click()
              setActiveTab('attachment')
            }}
          >
            🧪 Sandbox X-Ray (1 Attachment)
          </button>
        )}
      </div>

      {/* Main Investigation Workspace */}
      <div className={`email-card ${answered ? '' : 'scanning'}`}>
        {!answered && <div className="scan-overlay" />}

        {/* ================= TAB 1: EMAIL MESSAGE ================= */}
        {activeTab === 'email' && (
          <>
            <div className="email-head">
              <div className="email-row">
                <span className="email-label">FROM:</span>
                <span className="email-sender-val">{email.from}</span>
              </div>
              <div className="email-row">
                <span className="email-label">TO:</span>
                <span className="email-to-val">Tyler &lt;t.agent@ccdu.cybercity.gov&gt;</span>
              </div>
              <div className="email-row email-subject-row">
                <span className="email-label">SUBJECT:</span>
                <span className="email-subject">{email.subject}</span>
              </div>
              {email.attackType && (
                <div className="email-threat-tag">
                  <span className="threat-tag-icon">⚠️</span>
                  <span>CATEGORY: {email.attackType}</span>
                </div>
              )}
            </div>

            <div className="email-body">
              {email.body.split('\n').map((line, i) => (
                <span key={i}>
                  {line}
                  <br />
                </span>
              ))}

              {/* In-email inspectable links */}
              {email.links && email.links.length > 0 && (
                <div className="embedded-links-preview">
                  <div className="embedded-label">EMBEDDED HYPERLINKS IN MESSAGE:</div>
                  {email.links.map((link, idx) => (
                    <div
                      key={idx}
                      className="inspectable-link-row"
                      onMouseEnter={() => setHoveredLink(link)}
                      onMouseLeave={() => setHoveredLink(null)}
                      onClick={() => setActiveTab('links')}
                    >
                      <span className="link-anchor-text">🔗 {link.text}</span>
                      <span className="link-inspect-hint">Hover or click to sandbox inspect</span>
                    </div>
                  ))}
                </div>
              )}

              {/* In-email Attachment Card */}
              {email.attachment && (
                <div
                  className="embedded-attachment-box"
                  onClick={() => {
                    audio.click()
                    setActiveTab('attachment')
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

        {/* ================= TAB 2: CRYPTOGRAPHIC HEADERS ================= */}
        {activeTab === 'headers' && (
          <div className="headers-inspector-pane">
            <div className="inspector-head">
              <span className="inspector-title">◈ RFC 5322 RAW HEADER TELEMETRY</span>
              <span className="inspector-subtitle">Cryptographic validation layer</span>
            </div>

            <div className="headers-table">
              <div className="h-row">
                <span className="h-key">Return-Path:</span>
                <code className="h-val">{email.headers?.returnPath || 'N/A'}</code>
              </div>
              <div className="h-row">
                <span className="h-key">Originating IP:</span>
                <code className="h-val">{email.headers?.originIp || 'Unknown / Proxied'}</code>
              </div>
              <div className="h-row">
                <span className="h-key">SPF Authentication:</span>
                <span className={`h-val-badge ${email.headers?.spf?.includes('PASS') ? 'pass' : 'fail'}`}>
                  {email.headers?.spf || 'FAIL (Domain not authorized in DNS)'}
                </span>
              </div>
              <div className="h-row">
                <span className="h-key">DKIM Cryptographic Signature:</span>
                <span className={`h-val-badge ${email.headers?.dkim?.includes('PASS') ? 'pass' : 'fail'}`}>
                  {email.headers?.dkim || 'NONE (No digital signature found)'}
                </span>
              </div>
              <div className="h-row">
                <span className="h-key">DMARC Policy Alignment:</span>
                <span className={`h-val-badge ${email.headers?.dmarc?.includes('PASS') ? 'pass' : 'fail'}`}>
                  {email.headers?.dmarc || 'FAIL (DMARC Reject Policy Violation)'}
                </span>
              </div>
            </div>

            <div className="headers-tip-box">
              💡 <strong>Forensic Rule:</strong> Even if the sender name looks legitimate in your inbox, an SPF or DKIM failure indicates the sender was forged (spoofed) and did not originate from the true domain's mail servers.
            </div>
          </div>
        )}

        {/* ================= TAB 3: URL SANDBOX ================= */}
        {activeTab === 'links' && (
          <div className="links-inspector-pane">
            <div className="inspector-head">
              <span className="inspector-title">🔗 URL SANDBOX & REDIRECT TRACER</span>
              <span className="inspector-subtitle">Resolving underlying destination endpoints</span>
            </div>

            <div className="links-list">
              {email.links?.map((link, idx) => (
                <div key={idx} className={`link-detonation-card ${link.isSuspicious ? 'suspicious' : 'clean'}`}>
                  <div className="link-displayed">
                    <span className="ld-label">Anchor Text Seen by User:</span>
                    <strong>{link.text}</strong>
                  </div>
                  <div className="link-actual">
                    <span className="ld-label">Actual Target Destination:</span>
                    <code>{link.destination}</code>
                  </div>
                  <div className="link-verdict-badge">
                    {link.isSuspicious
                      ? '⚠️ SUSPICIOUS: Destination does not match official domain or targets external credential portal.'
                      : '✅ VERIFIED: Destination matches authentic verified infrastructure.'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 4: ATTACHMENT X-RAY ================= */}
        {activeTab === 'attachment' && email.attachment && (
          <div className="attachment-inspector-pane">
            <div className="inspector-head">
              <span className="inspector-title">🧪 AUTOMATED SANDBOX DETONATION</span>
              <span className="inspector-subtitle">Isolated VM malware behavior analysis</span>
            </div>

            <div className="sandbox-detonation-card">
              <div className="file-info-header">
                <div className="file-icon">📦</div>
                <div>
                  <div className="file-name">{email.attachment.name}</div>
                  <div className="file-type">{email.attachment.type}</div>
                </div>
              </div>

              <div className="sandbox-log">
                <div className="log-line">0.00s: File loaded into isolated sandbox container...</div>
                <div className="log-line">0.14s: Running static entropy & structural heuristic analysis...</div>
                <div className="log-line highlight">
                  0.32s: {email.attachment.sandboxScan}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= ACTION BUTTONS (BEFORE ANSWERING) ================= */}
        {!answered && (
          <div className="email-actions">
            <button
              className="btn btn-safe"
              onClick={() => {
                audio.click()
                onAnswer('safe')
              }}
            >
              ✅ MARK AS SAFE
            </button>
            <button
              className="btn btn-danger"
              onClick={() => {
                audio.click()
                onAnswer('phishing')
              }}
            >
              🎣 FLAG AS PHISHING
            </button>
          </div>
        )}
      </div>

      {/* ================= VERDICT & EVIDENCE PANEL (AFTER ANSWERING) ================= */}
      {answered && (
        <div className="verdict-wrapper">
          <div className={`verdict-panel ${correct ? 'correct' : 'wrong'}`}>
            <div className="verdict-banner">
              <span className="verdict-icon">{correct ? '✔' : '✘'}</span>
              <span className="verdict-title">
                {correct
                  ? `THREAT NEUTRALIZED — Accurately classified as ${label}`
                  : `BREACH COMPROMISE — Intercept was actually ${label}`}
              </span>
            </div>

            <div className="verdict-details">
              <div className="verdict-attack-type">
                <strong>Attack Classification:</strong> {email.attackType}
              </div>

              <div className="flag-list">
                <div className="flag-list-heading">
                  {correct ? '◈ Forensic evidence verified:' : '◈ Critical tells overlooked:'}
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
              PROCEED TO NEXT INTERCEPT ▶
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
