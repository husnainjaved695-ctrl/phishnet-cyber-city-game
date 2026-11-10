# PHISHNET: Cyber City Protocol // FYP Edition

A visual novel cyber crime investigation game inspired by modern 2D graphic point-and-click adventure games (like *Summertime Saga*), tailored 100% for a clean, academic, PG-rated cybersecurity education Final Year Project (FYP).

Built with **React 18**, **Vite**, and procedural SVG/Vector graphics — running completely offline without external image or audio files.

---

## 🌟 Key Features & Systems

### 1. Visual Novel & Point-and-Click Presentation
- **Illustrated Vector Character Busts**:
  - **ECHO**: Holographic AI companion with dynamic emotional reaction states (`neutral`, `analyzing`, `alert`, `proud`, `victory`).
  - **Director Kovacs**: Veteran CCDU Chief with cybernetic optic implant and trench coat.
  - **Agent Tyler**: Player character with tactical CCDU badge and cyber earpiece.
  - **PHANTOM**: Syndicate mastermind with digital glitch mask and hooded cowl.
  - **Victim & Witness Sprites**: Marcus Reed (CFO), Dr. Cheryl Lin (Hospital Admin), Kiran Patel (University Dev).
- **Summertime Saga Style Dialogue Interface**:
  - Thematic character nameplate with role designation and custom accent glow.
  - Typewriter animation with skip controls.
  - Dual-speaker character stage supporting multi-character conversations.
- **Illustrated Scenic Environments**:
  - CCDU Operations Command Hub (panoramic neon skyline, 3D holographic city grid, live threat telemetry).
  - Cyber City District Map with river, glowing highways, and sector borders.
  - Digital Forensics Investigation Lab with server racks and packet sniffers.
  - Sector-specific locations (Corporate Tower, University Campus, Hospital Core).

### 2. Interactive In-Game "CyberDeck" Smartphone
- Accessible at any time via the top HUD or by pressing `P` / `D` on your keyboard.
- **Interactive Apps**:
  - 💬 **CCDU Comms**: Direct chat threads with ECHO, Director Kovacs, and Informant "Zero-Day".
  - 📧 **Active Cases**: Jump directly into intercepted cases.
  - 🔬 **Forensics Toolkit**: Real-time URL reputation scanner and domain verification tester.
  - 📚 **Cyberpedia**: In-game cybersecurity threat encyclopedia detailing forensic tells for all attack vectors.
  - 🗺️ **District Radar**: Sector fast travel.
  - 🎖️ **Dossier & Badges**: Agent credentials, XP level, and unlocked commendation badges.

### 3. Interactive Point-and-Click District Map
- Six interactive sector pins across the Cyber City metropolitan map.
- Live radar pings on active breach sectors.
- Detailed hover tooltips showing threat level (`LOW`, `MEDIUM`, `HIGH`, `CRITICAL`), intel briefs, and direct deployment buttons.

### 4. Interactive Forensic Investigation Toolkit (On Every Case)
Instead of static text, players have real investigative tools:
- ✉️ **Intercepted Message**: Inspect email subject, sender, and embedded links.
- 🔍 **Cryptographic Headers**: Inspect raw RFC 5322 telemetry — SPF (`PASS` vs `FAIL`), DKIM cryptographic signatures, DMARC policy alignment, Origin IP, and Return-Path.
- 🔗 **URL Sandbox**: Detonates hyperlinked anchor text to reveal true underlying target URLs and redirect chains.
- 🧪 **Sandbox X-Ray**: Automated VM detonation of attachments (`.zip`, `.docm`, `.png`, `.pdf`) showing heuristic scan results.

---

## 🛡️ 6 Modern Cyber Attack Vectors (Curriculum)

1. **Chapter 1: ROOKIE INBOX** — *Mass Phishing & Urgency Traps*
   - Advance fee lottery fraud, account suspension intimidation, delivery fee harvesting.
2. **Chapter 2: THE IMPERSONATORS** — *Typosquatting & Brand Cloning*
   - Mismatched domain letters (e.g. `microsft.com`), ZIP archive malware droppers, external IT helpdesks.
3. **Chapter 3: SPEAR & WHALE** — *Targeted Infiltration & BEC*
   - Business Email Compromise, CEO gift card fraud, weaponized Word document macros (`.docm`).
4. **Chapter 4: QUISHING & SMISHING (New Attack Vector)** — *Mobile Threats & QR Traps*
   - QR code phishing bypassing text filters, SMS banking alerts, MFA push fatigue / bombing.
5. **Chapter 5: SUPPLY CHAIN & INVOICE HIJACK (New Attack Vector)** — *Vendor Compromise*
   - IBAN bank wire swap on legitimate vendor threads, illicit cloud OAuth consent grants, poisoned NPM packages.
6. **Chapter 6: THE FINAL BAIT: GHOST PROTOCOL (New Attack Vector)** — *AiTM & Synthetic Impersonation*
   - Adversary-in-the-Middle (AiTM) reverse proxies stealing session tokens, AI voice clone memos, PHANTOM impersonating ECHO.

---

## 🚀 How to Run

1. Open your terminal in the project directory:
   ```bash
   npm run dev
   ```
2. Open the URL Vite outputs in your browser:
   ```
   http://localhost:5173
   ```
3. Click anywhere to unlock audio, and begin your investigation!

---

## ⌨️ Controls & Shortcuts
- `Left Click`: Advance dialogue, select forensic tools, make case verdicts.
- `P` or `D`: Toggle the **CyberDeck** smartphone interface.
- `M`: Toggle audio mute in the HUD.
