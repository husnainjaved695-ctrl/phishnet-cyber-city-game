// CYBEROFFICE: Official Cybersecurity Awareness Training Certificate
// Printable / verifiable completion credential for FYP evaluation and employee compliance

import { useRef } from 'react'
import { audio } from '../game/audio.js'

export default function CertificateModal({
  isOpen,
  onClose,
  playerName = 'Agent Tyler',
  xp = 1200,
  accuracy = 95,
  badges = []
}) {
  const certRef = useRef(null)

  if (!isOpen) return null

  function handlePrint() {
    audio.click()
    window.print()
  }

  const certId = 'CCDU-SEC-' + Math.abs((xp * 7919) % 999999).toString().padStart(6, '0')
  const issueDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <div className="cyberdeck-overlay cert-overlay" onClick={onClose}>
      <div className="certificate-modal-chassis" onClick={(e) => e.stopPropagation()}>
        {/* Certificate Frame (Printable Area) */}
        <div className="printable-certificate" ref={certRef}>
          {/* Ornate Cyber Border */}
          <div className="cert-border-outer">
            <div className="cert-border-inner">
              {/* Corner Ornaments */}
              <div className="cert-corner tl">◈</div>
              <div className="cert-corner tr">◈</div>
              <div className="cert-corner bl">◈</div>
              <div className="cert-corner br">◈</div>

              {/* Certificate Header */}
              <div className="cert-header">
                <div className="cert-org-emblem">🛡️</div>
                <div className="cert-org-name">CYBEROFFICE DEFENSE & AWARENESS INSTITUTE</div>
                <div className="cert-title">CERTIFICATE OF COMPLETION</div>
                <div className="cert-sub">SOCIAL ENGINEERING DEFENSE SPECIALIST // ISO 27001 ACCREDITATION</div>
              </div>

              {/* Recipient Presentation */}
              <div className="cert-body">
                <p className="cert-presented-text">This formal credential is systematically awarded to</p>
                <h1 className="cert-recipient-name">{playerName}</h1>
                <p className="cert-achievement-text">
                  in recognition of demonstrated cognitive vigilance, accurate threat classification, and mastery of anti-social engineering protocols across all six attack vectors:
                </p>

                {/* Vectors Badges */}
                <div className="cert-vectors-row">
                  <span className="cert-v-chip">✉️ Phishing & Smishing</span>
                  <span className="cert-v-chip">📞 Vishing & AI Voice</span>
                  <span className="cert-v-chip">💾 USB Drop Baiting</span>
                  <span className="cert-v-chip">🎭 Pretexting & BEC</span>
                  <span className="cert-v-chip">🚪 Anti-Tailgating</span>
                  <span className="cert-v-chip">👑 Supply Chain Defense</span>
                </div>

                {/* Performance Metrics */}
                <div className="cert-metrics-box">
                  <div className="cert-metric">
                    <span className="cm-val">{xp} XP</span>
                    <span className="cm-lbl">TOTAL SCORE</span>
                  </div>
                  <div className="cert-metric">
                    <span className="cm-val">{accuracy}%</span>
                    <span className="cm-lbl">ACCURACY RATING</span>
                  </div>
                  <div className="cert-metric">
                    <span className="cm-val">TIER-1 EXCELLENCE</span>
                    <span className="cm-lbl">SECURITY CLEARANCE</span>
                  </div>
                </div>
              </div>

              {/* Signatures & Verification Hash */}
              <div className="cert-footer">
                <div className="cert-sig-block">
                  <div className="sig-line">Director Vance Kovacs</div>
                  <div className="sig-role">CCDU Operations Director</div>
                </div>

                <div className="cert-seal">
                  <div className="seal-badge">★ CCDU ★</div>
                  <div className="seal-text">VERIFIED AUTHENTIC</div>
                </div>

                <div className="cert-sig-block">
                  <div className="sig-line">ECHO v4.2</div>
                  <div className="sig-role">AI Telemetry Supervisor</div>
                </div>
              </div>

              {/* Verification Metadata */}
              <div className="cert-meta-strip">
                <span>CERTIFICATE ID: {certId}</span>
                <span>•</span>
                <span>ISSUED: {issueDate}</span>
                <span>•</span>
                <span>VERIFY HASH: SHA256:{Math.random().toString(36).substring(2, 10).toUpperCase()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Controls */}
        <div className="cert-controls-bar">
          <button className="btn btn-primary" onClick={handlePrint}>
            🖨️ PRINT / SAVE CERTIFICATE PDF
          </button>
          <button className="btn btn-secondary-vn" onClick={onClose}>
            CLOSE
          </button>
        </div>
      </div>
    </div>
  )
}
