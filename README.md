# CYBEROFFICE: Social Engineering Awareness Training Game // FYP Edition

An educational visual novel & point-and-click cybersecurity training game designed to teach employees, students, and professionals how to detect and counter modern **Social Engineering Attacks**.

Inspired by the character art and point-and-click presentation of modern 2D adventure games (like *Summertime Saga*), tailored **100% for an academic, professional, and PG-rated** Final Year Project (FYP).

Built with **React 18**, **Vite**, and procedural SVG/Vector graphics — running completely offline without external image or audio files.

---

## 🌟 General Social Engineering Curriculum (6 Modules)

CYBEROFFICE moves beyond email phishing to cover the full spectrum of psychological manipulation:

1. **Module 1: PHISHING & SMISHING (Digital Messaging Attacks)**
   - Typosquatted corporate domains, fake account suspension countdowns, SMS banking smishing lures, delivery card harvesting.
2. **Module 2: VISHING & AI DEEPFAKE CALLS (Voice Social Engineering)**
   - Telephone pretexting: Fake IT Help Desk demanding MFA one-time codes, generative AI voice clones of executive leadership, automated IVR bank dialers.
3. **Module 3: BAITING & WEAPONIZED USB DROPS (Physical / Curiosity Traps)**
   - "Executive Salary List" USB flash drives dropped in breakrooms/parking lots, BadUSB keystroke injectors, elevator flyers with malicious wellness app QR codes.
4. **Module 4: PRETEXTING & EXECUTIVE FRAUD (Fabricated Personas & BEC)**
   - Fake regulatory compliance auditors demanding employee SSNs, Business Email Compromise (CEO Gift Card Fraud), rogue HVAC contractors demanding unescorted server room access.
5. **Module 5: TAILGATING & PHYSICAL INTRUSION (Perimeter Security)**
   - Piggybacking through RFID security doors under the pretext of holding heavy catering boxes, "I forgot my badge" excuses, dumpster diving outside HR printing rooms.
6. **Module 6: SUPPLY CHAIN & WATERING HOLE (Ecosystem Compromise)**
   - Vendor IBAN bank wire swap on ongoing invoices, Adversary-in-the-Middle (AiTM) reverse proxy session hijacking, synthetic AI companion impersonation.

---

## 🎵 Generative Cyberpunk Soundtrack Engine

Features an offline, multi-track procedural electronic music synthesizer (Web Audio API):
- **Cyber-Noir (108 BPM)**: Moody detective theme with 16th-note electro bass and plucked synth arpeggios.
- **Neon Pulse (122 BPM)**: Driving synthwave beat with electronic kick and snare rhythm.
- **Matrix Lockdown (116 BPM)**: High-tension sub-bass pulse and warning cadence.
- Interactive soundtrack menu in the top HUD and CyberDeck.

---

## 📱 In-Game "CyberDeck" Smartphone

Accessible at any time via the top HUD or by pressing **`P`** or **`D`**:
- 💬 **Security Comms**: Direct chat threads with ECHO, Director Kovacs, and Informant *"Zero-Day"*.
- 📁 **Active Incidents**: Direct case triage browser.
- 🔬 **Forensics Toolkit**: Real-time URL and domain reputation scanner.
- 📚 **Cyberpedia**: In-game social engineering threat encyclopedia detailing forensic tells for all attack vectors.
- 🎵 **Soundtrack**: Track switcher and volume controls.
- 🎖️ **Dossier & Badges**: Agent credentials, XP level, and commendations.

---

## 🔍 Forensic Investigation Toolkit (On Every Incident)

- ✉️ **Intercept View / Voice Player**: Inspect emails, listen to telephone recordings with interactive audio waveforms, or inspect found physical media.
- 🔍 **Protocol & Origin Headers**: Raw RFC 5322 telemetry — SPF, DKIM, DMARC, Origin IP, and VoIP SIP origin.
- 🔗 **URL Sandbox**: Detonates hyperlinked anchor text to reveal true underlying target URLs.
- 🧪 **Forensic X-Ray**: Automated VM detonation of attachments (`.zip`, `.docm`, `.exe`, `.png`, `.pdf`) and acoustic deepfake spectral checks.

---

## 🚀 How to Run

1. Open your terminal in the project directory:
   ```bash
   npm run dev
   ```
2. Open the URL Vite prints (usually `http://localhost:5173`) in your browser.
3. Click anywhere to activate audio and the background cyber soundtrack!

---

## ⌨️ Controls & Shortcuts
- `Left Click`: Advance dialogue, inspect tools, select verdicts.
- `P` or `D`: Open / close the **CyberDeck** smartphone.
- `M`: Toggle audio mute.
