// CYBEROFFICE: Social Engineering Awareness Training Game
// Comprehensive Curriculum Covering All Major Social Engineering Vectors:
// 1. Phishing & Smishing (Digital Messaging)
// 2. Vishing & Voice Social Engineering (Phone / Deepfakes)
// 3. Baiting & Weaponized Media (Curiosity / USB Drops)
// 4. Pretexting & Executive Fraud (Fabricated Identities & BEC)
// 5. Tailgating & Physical Intrusion (Badge & Access Deception)
// 6. Watering Hole & Supply Chain (Ecosystem & Vendor Hijacking)

export const CHAPTERS = [
  {
    id: 0,
    title: 'PHISHING & SMISHING',
    category: 'Digital Messaging Attacks',
    sub: 'Module 1 — Spotting Urgent Inbox & SMS Traps',
    icon: '✉️',
    location: 'CYBEROFFICE — WORKSTATION LEVEL 1',
    threat: 'LOW',
    sectorBg: 'ccdu_hub',
    intro: `ECHO: "Welcome to CYBEROFFICE, Detective. Social engineering is the art of manipulating human psychology rather than hacking code. Attackers don't break through firewalls when they can simply trick an employee into opening the door.\n\n"PHANTOM's syndicate starts with deceptive digital messages: mass emails and SMS alerts (Smishing) designed to create sudden panic or excitement.\n\n"Examine the sender credentials, inspect cryptographic headers, and sandbox every link before making your call: SAFE or MALICIOUS SOCIAL ENGINEERING."`,
    missionBrief: 'Neutralize 5 digital phishing and smishing lures targeting office staff.',
    emails: [
      {
        id: 'c0_e1',
        type: 'email',
        from: 'it-alerts@paypa1-security.com',
        subject: 'URGENT: Corporate PayPal Billing Suspended in 24 Hours',
        body: `Dear Office Administrator,\n\nWe detected unauthorized login attempts to your corporate PayPal account from an unrecognized IP.\n\nYour account will be PERMANENTLY CLOSED within 24 hours unless verified.\n\nVerify Immediately: paypa1-security.com/verify-now\n\n— PayPal Security Operations`,
        answer: 'phishing',
        attackType: 'Phishing (Typosquatting & Fear Bait)',
        headers: {
          spf: 'FAIL (Domain not authorized)',
          dkim: 'NONE',
          dmarc: 'FAIL',
          originIp: '185.220.101.44 (Foreign Bulletproof Proxy)',
          returnPath: 'harvester@paypa1-security.com'
        },
        links: [
          { text: 'paypa1-security.com/verify-now', destination: 'https://paypa1-security.com/harvest', isSuspicious: true }
        ],
        attachment: null,
        flags: [
          'Typosquatting: "paypa1" uses the numeral "1" instead of the letter "l"',
          'Manufactured fear: 24-hour countdown designed to induce cognitive rush and panic',
          'Generic greeting "Dear Office Administrator" instead of named account holder',
          'Directs users to enter financial credentials into an external unverified domain'
        ]
      },
      {
        id: 'c0_e2',
        type: 'sms',
        from: '+1 (800) 555-0199 [SMS GATEWAY]',
        subject: '📱 INCOMING SMS INTERCEPT // Mobile Phone Alert',
        body: `[BANK ALERT] Urgent: A debit of $849.00 to 'Global Tech Imports' was attempted on your corporate corporate card.\n\nIf you did NOT authorize this transaction, click immediately to decline and freeze card:\nhttps://chase-mobile-sec.com/card-verify?id=8842`,
        answer: 'phishing',
        attackType: 'Smishing (SMS Social Engineering)',
        headers: {
          spf: 'N/A (SMS Protocol)',
          dkim: 'N/A',
          dmarc: 'N/A',
          originIp: 'SMS Gateway #4129 (Anonymous Web SMS Relayer)',
          returnPath: 'N/A'
        },
        links: [
          { text: 'https://chase-mobile-sec.com/card-verify', destination: 'https://chase-mobile-sec.com/harvest-cvv', isSuspicious: true }
        ],
        attachment: null,
        flags: [
          'Smishing attack: shifts deception to personal mobile devices outside corporate network monitoring',
          'Spoofed domain "chase-mobile-sec.com" does not belong to verified bank infrastructure',
          'Harvests debit card numbers, PINs, and full billing details under the pretext of freezing card',
          'Banks never demand credential logins via unsolicited SMS shortlinks'
        ]
      },
      {
        id: 'c0_e3',
        type: 'email',
        from: 'sarah.jenkins@cyberoffice-corp.com',
        subject: 'Team lunch this Friday at the courtyard cafe?',
        body: `Hey Tyler,\n\nA few of us from the accounting department are grabbing lunch at the Italian place across the street this Friday at 12:30.\n\nLet me know if you want to tag along so I can grab a larger table!\n\nBest,\nSarah Jenkins`,
        answer: 'safe',
        attackType: 'Legitimate Workplace Communication',
        headers: {
          spf: 'PASS (cyberoffice-corp.com)',
          dkim: 'PASS',
          dmarc: 'PASS',
          originIp: '10.240.4.15 (Internal Exchange Relay)',
          returnPath: 'sarah.jenkins@cyberoffice-corp.com'
        },
        links: [],
        attachment: null,
        flags: [
          'Sender matches verified internal corporate email domain',
          'Relaxed, friendly tone with zero urgency or emotional manipulation',
          'No links, no requests for passwords, zero financial asks',
          'Authentic internal workplace peer invitation'
        ]
      },
      {
        id: 'c0_e4',
        type: 'email',
        from: 'postal-tracking@fedex-express-delivery.net',
        subject: 'Action Required: Office Equipment Delivery Pending Redelivery Fee',
        body: `Your scheduled shipment of 'Ergonomic Monitor Mounts' could not be completed today due to an incorrect suite number.\n\nA redelivery charge of $3.50 is required before dispatch.\n\nConfirm suite and pay fee: fedex-express-delivery.net/redeliver`,
        answer: 'phishing',
        attackType: 'Delivery Fee Card Harvesting',
        headers: {
          spf: 'FAIL',
          dkim: 'NONE',
          dmarc: 'FAIL',
          originIp: '94.156.65.112',
          returnPath: 'bounce@fedex-express-delivery.net'
        },
        links: [
          { text: 'fedex-express-delivery.net/redeliver', destination: 'https://fedex-express-delivery.net/checkout', isSuspicious: true }
        ],
        attachment: null,
        flags: [
          'Real FedEx operates strictly from fedex.com, not a ".net" lookalike domain',
          'Small nominal fee ($3.50) is psychological bait to harvest credit card and CVV numbers',
          'Lacks any valid commercial tracking number or recipient recipient verification',
          'Classic delivery social engineering lure targeting office administration'
        ]
      },
      {
        id: 'c0_e5',
        type: 'email',
        from: 'facilities@cyberoffice-corp.com',
        subject: 'Notice: Scheduled Office HVAC Maintenance this Saturday',
        body: `All Staff,\n\nPlease note our building facility contractors will perform scheduled air handling maintenance on Floors 3 through 6 this Saturday from 08:00 to 14:00.\n\nNo access restrictions will be in place. If you plan to work over the weekend, please carry your standard RFID access badge.\n\nRegards,\nFacilities Operations`,
        answer: 'safe',
        attackType: 'Legitimate Internal Operations Broadcast',
        headers: {
          spf: 'PASS (cyberoffice-corp.com)',
          dkim: 'PASS',
          dmarc: 'PASS',
          originIp: '10.240.1.10',
          returnPath: 'facilities@cyberoffice-corp.com'
        },
        links: [],
        attachment: null,
        flags: [
          'Authentic internal broadcast with valid domain credentials',
          'Informs staff of routine operations without requesting credentials or actions',
          'Reinforces security compliance by reminding staff to carry official RFID badges',
          'Standard verified operational notice'
        ]
      }
    ]
  },
  {
    id: 1,
    title: 'VISHING & VOICE ATTACKS',
    category: 'Voice Social Engineering',
    sub: 'Module 2 — Telephone Scams & Deepfake Audio Pretexts',
    icon: '📞',
    location: 'CYBEROFFICE — CORPORATE CALL CENTER',
    threat: 'MEDIUM',
    sectorBg: 'forensics_lab',
    intro: `ECHO: "Warning: PHANTOM has deployed VISHING (Voice Phishing). When digital filters catch suspicious emails, social engineers pick up the phone.\n\n"Attackers use caller ID spoofing to display internal extensions like 'IT Help Desk' or executive numbers. Some even synthesize real-time AI deepfake voices of your CEO.\n\n"They exploit professional courtesy, urgency, and fear of authority to demand one-time MFA codes, employee passwords, and confidential wire authorizations over the phone. Let's inspect these voice intercepts!"`,
    missionBrief: 'Identify 5 voice social engineering and deepfake telephone intercepts.',
    emails: [
      {
        id: 'c1_e1',
        type: 'phone_call',
        from: 'CALLER ID: +1 (555) 019-4822 [Spoofed: IT Help Desk Ext. 402]',
        subject: '📞 INCOMING TELEPHONE INTERCEPT // Desk Phone Recording',
        body: `CALL TRANSCRIPT:\nCaller: "Hey Tyler, this is Kevin from Corporate IT Infrastructure. We're migrating your division's VPN certificates right now to avoid system outages.\n\nI just pushed an authorization prompt to your Microsoft Authenticator app. I need you to read off the 6-digit number on your screen right now so I can bind your workstation token. Hurry, the session expires in 20 seconds!"`,
        answer: 'phishing',
        attackType: 'Vishing / MFA Token Theft (Voice Phishing)',
        headers: {
          spf: 'N/A (Voice Call)',
          dkim: 'N/A',
          dmarc: 'N/A',
          originIp: 'SIP VoIP Trunk via Anonymous Overseas Gateway',
          returnPath: 'VoIP Origin: Tor Exit Relay Node'
        },
        links: [],
        attachment: null,
        vishingMeta: {
          callerName: 'Kevin (Alleged IT Support)',
          spoofedNumber: 'CCDU Internal Ext. 402',
          backgroundNoise: 'Call Center Chatter & Telemarketing Murmurs',
          acousticScore: 'Suspicious VoIP Jitter Detected'
        },
        flags: [
          'IT policy strictly dictates: Legit IT staff NEVER ask employees to read back MFA codes over the phone',
          'Manufactured 20-second countdown engineered to prevent critical thinking',
          'Caller ID spoofing: anyone can display arbitrary phone numbers with VoIP tools',
          'Classic voice social engineering aiming to harvest session MFA tokens'
        ]
      },
      {
        id: 'c1_e2',
        type: 'phone_call',
        from: 'CALLER ID: +1 (555) 234-9911 [CEO Executive Office Direct Line]',
        subject: '📞 INCOMING TELEPHONE INTERCEPT // Urgent Voicemail',
        body: `VOICEMAIL TRANSCRIPT (AI Acoustic Analysis):\n"Tyler, this is Jonathan Martin. I'm currently at the airport boarding a private charter to Zurich. My mobile signal is breaking up.\n\nI need you to contact accounting and execute an emergency wire of $142,000 to our Swiss consulting partner Alpine Holdings before 5 PM today. The details are in my follow-up memo. Do not call me back, I have to power down my device."`,
        answer: 'phishing',
        attackType: 'AI Synthetic Voice Clone / Executive Vishing',
        headers: {
          spf: 'N/A',
          dkim: 'N/A',
          dmarc: 'N/A',
          originIp: 'VoIP SIP Gateway #991',
          returnPath: 'N/A'
        },
        links: [],
        attachment: {
          name: 'Voicemail_Executive_Jonathan_Martin.wav',
          type: 'Audio Recording (WAV)',
          sandboxScan: 'CRITICAL: Acoustic spectral analysis indicates 99.2% probability of generative AI voice cloning'
        },
        vishingMeta: {
          callerName: 'Jonathan Martin (Synthetic Voice)',
          spoofedNumber: 'CEO Direct Line',
          backgroundNoise: 'Synthesized Airport Jet Engine Ambience',
          acousticScore: 'AI Deepfake Signature Detected'
        },
        flags: [
          'Deepfake audio: attackers sample executive voices from public webinars and conferences to clone timbre',
          '"Do not call me back" deliberately cuts off out-of-band verification',
          'Urgent wire transfer request violating standard multi-signoff financial controls',
          'Acoustic sandbox analysis detected synthetic robotic cadence and frequency artifacts'
        ]
      },
      {
        id: 'c1_e3',
        type: 'phone_call',
        from: 'CALLER ID: Ext. 2104 [Internal Directory: David Ross, QA Team]',
        subject: '📞 INCOMING TELEPHONE INTERCEPT // Internal Desk Call',
        body: `CALL TRANSCRIPT:\nCaller: "Hey Tyler! Just wanted to make sure you saw my Jira ticket for the new frontend test suite. Whenever you have 10 minutes this afternoon, let's hop on the regular Zoom bridge and walk through the test fixtures.\n\nNo hurry at all, whenever your meetings wrap up!"`,
        answer: 'safe',
        attackType: 'Legitimate Internal Collaboration Call',
        headers: {
          spf: 'PASS',
          dkim: 'PASS',
          dmarc: 'PASS',
          originIp: 'Internal PBX Extension 2104 (Building A, Floor 3)',
          returnPath: 'N/A'
        },
        links: [],
        attachment: null,
        vishingMeta: {
          callerName: 'David Ross (QA Lead)',
          spoofedNumber: 'None (Verified Internal PBX)',
          backgroundNoise: 'Quiet Office Typing & Air Handling',
          acousticScore: 'Natural Human Voice Verified'
        },
        flags: [
          'Call originates from verified internal physical PBX line',
          'Directs collaboration to established company tools (Jira, Zoom bridge)',
          'Zero urgency, zero requests for credentials, passwords, or bypasses',
          'Normal daily peer communication'
        ]
      },
      {
        id: 'c1_e4',
        type: 'phone_call',
        from: 'CALLER ID: +1 (800) 242-7338 [Spoofed: Corporate Bank Fraud Desk]',
        subject: '📞 INCOMING TELEPHONE INTERCEPT // Automated Security Call',
        body: `AUTOMATED ROBOCALL TRANSCRIPT:\n"This is an automated security broadcast from Corporate Commercial Banking. A suspicious wire attempt of $50,000 was flagged on your operating account.\n\nTo speak to a fraud specialist and cancel this transaction immediately, press 1 now and state your employee security PIN and social security number."`,
        answer: 'phishing',
        attackType: 'Automated Vishing / Interactive Voice Response (IVR) Trap',
        headers: {
          spf: 'N/A',
          dkim: 'N/A',
          dmarc: 'N/A',
          originIp: 'Foreign SIP Trunk',
          returnPath: 'N/A'
        },
        links: [],
        attachment: null,
        vishingMeta: {
          callerName: 'Automated Fraud System (Spoofed)',
          spoofedNumber: 'Bank 1-800 Fraud Desk',
          backgroundNoise: 'Synthesized Automated Prompts',
          acousticScore: 'External Robocall Dialer'
        },
        flags: [
          'Automated IVR robocall designed to collect employee PINs and SSNs',
          'Banks never solicit sensitive personal identifiers via inbound automated calls',
          'Fabricated $50,000 transaction induces panic to bypass security training',
          'Protocol mandates hanging up and calling the official number on the back of the physical bank card'
        ]
      },
      {
        id: 'c1_e5',
        type: 'phone_call',
        from: 'CALLER ID: Ext. 1002 [Reception Desk // Building Security]',
        subject: '📞 INCOMING TELEPHONE INTERCEPT // Front Desk Call',
        body: `CALL TRANSCRIPT:\nCaller: "Hi Tyler, this is Maria at the front reception desk. We have a package delivery from DHL for your department that requires a physical signature.\n\nCould you or someone from your team swing by the lobby whenever you get a break to sign for it?\n\nThank you!"`,
        answer: 'safe',
        attackType: 'Legitimate Reception Notification',
        headers: {
          spf: 'PASS',
          dkim: 'PASS',
          dmarc: 'PASS',
          originIp: 'Front Desk Terminal Extension 1002',
          returnPath: 'N/A'
        },
        vishingMeta: {
          callerName: 'Maria (Front Desk Reception)',
          spoofedNumber: 'Verified Lobby PBX',
          backgroundNoise: 'Lobby Chimes & Footsteps',
          acousticScore: 'Verified Internal PBX Audio'
        },
        links: [],
        attachment: null,
        flags: [
          'Authentic internal call from physical building reception desk',
          'Requests employee to physically come to reception to sign for delivery',
          'Zero requests for digital credentials or sensitive data over phone',
          'Standard physical office procedure'
        ]
      }
    ]
  },
  {
    id: 2,
    title: 'BAITING & USB DROPS',
    category: 'Curiosity & Physical Baiting Attacks',
    sub: 'Module 3 — The Parking Lot Flash Drive Trap',
    icon: '💾',
    location: 'CYBEROFFICE — BREAKROOM & PARKING LOT',
    threat: 'HIGH',
    sectorBg: 'forensics_lab',
    intro: `ECHO: "Look down, Agent. Social engineers know human curiosity is one of the most powerful vulnerabilities. This is BAITING.\n\n"Attackers deliberately leave physical USB flash drives in parking lots, elevator bays, or breakrooms with enticing labels like 'Executive Salaries 2041' or 'Confidential Staff Layoff List'.\n\n"The moment a curious employee plugs that flash drive into their work PC, an automated BadUSB payload or HID attack injects malware into the corporate network within seconds. Never plug unknown media into your workstation!"`,
    missionBrief: 'Analyze 5 physical media and curiosity baiting incidents around the building.',
    emails: [
      {
        id: 'c2_e1',
        type: 'usb_drop',
        from: 'PHYSICAL OBJECT INCIDENT // Location: 2nd Floor Breakroom Table',
        subject: '💾 PHYSICAL USB FLASH DRIVE DISCOVERED',
        body: `INCIDENT REPORT // PHYSICAL SECURITY:\nA metallic SanDisk 64GB USB flash drive was found on the coffee table in the employee breakroom.\n\nPhysical Label (Handwritten Sticker): "CONFIDENTIAL — Q4 EXECUTIVE SALARY & BONUS ROSTER.xlsx"\n\nAn employee considered plugging it into their laptop to find out who owned it. Forensic sandbox inspection was requested.`,
        answer: 'phishing',
        attackType: 'USB Drop Attack / Hardware BadUSB Baiting',
        headers: {
          spf: 'N/A (Physical Hardware Device)',
          dkim: 'N/A',
          dmarc: 'N/A',
          originIp: 'N/A',
          returnPath: 'N/A'
        },
        links: [],
        attachment: {
          name: 'Device_Analysis_USB_VID_0483.bin',
          type: 'Hardware Emulation (BadUSB Keystroke Injector)',
          sandboxScan: 'CRITICAL: Microcontroller emulates USB Keyboard (Rubber Ducky). Injects hidden PowerShell reverse shell in 0.4 seconds upon insertion.'
        },
        flags: [
          'Classic USB Drop attack: exploiting curiosity and salary gossip to bypass network defenses',
          'Handwritten sticker designed to lure staff into opening weaponized spreadsheets',
          'Hardware is programmed as a Human Interface Device (HID) that types terminal commands at 1000 WPM',
          'Golden Rule: NEVER insert found physical media into any corporate or personal machine'
        ]
      },
      {
        id: 'c2_e2',
        type: 'email',
        from: 'perks@employee-rewards-exclusive.biz',
        subject: '🎁 Congratulations! Claim Your Free $100 Starbucks Card',
        body: `Dear Employee,\n\nAs part of our Q3 Employee Appreciation Week, you have been selected to receive a complimentary $100 Starbucks Digital Gift Card.\n\nTo activate your card, download and run the rewards claim assistant: Rewards_Setup_v2.exe\n\nEnjoy your coffee!\n— Corporate Employee Perks Committee`,
        answer: 'phishing',
        attackType: 'Digital Baiting / Malicious Executable Trojan',
        headers: {
          spf: 'FAIL',
          dkim: 'NONE',
          dmarc: 'FAIL',
          originIp: '185.196.220.30',
          returnPath: 'dropper@employee-rewards-exclusive.biz'
        },
        links: [],
        attachment: {
          name: 'Rewards_Setup_v2.exe',
          type: 'Windows Executable (.exe)',
          sandboxScan: 'MALICIOUS: Trojan Infostealer. Harvests browser stored passwords and crypto wallets.'
        },
        flags: [
          'Digital baiting: offering free tangible goods (gift cards, gadgets) in exchange for downloading software',
          'Delivering an executable file (.exe) disguised as a "rewards assistant"',
          'External sender domain ends in .biz with zero internal HR sponsorship',
          'Legitimate corporate perk programs never require employees to run arbitrary .exe installers'
        ]
      },
      {
        id: 'c2_e3',
        type: 'usb_drop',
        from: 'IT LOGISTICS DISPATCH // Location: IT Help Desk Station',
        subject: '💾 OFFICIAL CORPORATE ASSET DEPLOYMENT: Encrypted Recovery Key',
        body: `IT ASSET TRANSFER TICKET #88412:\nHardware: IronKey D300S Hardware-Encrypted USB Drive\nSerial: IK-99412-SEC\nDelivered directly by Senior Systems Engineer to Employee with signed chain-of-custody transfer document.\n\nPurpose: Secure offline BitLocker cryptographic recovery keys for Division Backup.`,
        answer: 'safe',
        attackType: 'Legitimate Chain-of-Custody Hardware Transfer',
        headers: {
          spf: 'PASS',
          dkim: 'PASS',
          dmarc: 'PASS',
          originIp: '10.240.0.1 (IT Systems Registry)',
          returnPath: 'N/A'
        },
        links: [],
        attachment: {
          name: 'BitLocker_Key_Manifest.pdf',
          type: 'Clean Document (PDF)',
          sandboxScan: 'CLEAN: Certified IronKey hardware signature verified in enterprise Active Directory'
        },
        flags: [
          'Verified chain-of-custody documentation with signed IT logistics ticket',
          'Enterprise hardware-encrypted media assigned by authorized staff member in person',
          'Registered asset serial number matches internal inventory database',
          'Legitimate IT infrastructure procedure'
        ]
      },
      {
        id: 'c2_e4',
        type: 'qr_drop',
        from: 'PHYSICAL POSTER INCIDENT // Location: Office Elevator Lobby',
        subject: '📷 PHYSICAL FLYER WITH QR CODE: "Company Wellness App"',
        body: `PHYSICAL SECURITY DISCOVERY:\nA glossy poster was taped to the elevator lobby mirror:\n\n"NEW: Download the Official CyberOffice Wellness & Mental Health App! Track fitness and earn bonus PTO days. Scan the QR code below on your smartphone to install."\n\n[ QR_CODE_WELLNESS_APP.PNG ]`,
        answer: 'phishing',
        attackType: 'Physical Quishing / Rogue QR Code Baiting',
        headers: {
          spf: 'N/A (Physical Flyer)',
          dkim: 'N/A',
          dmarc: 'N/A',
          originIp: 'N/A',
          returnPath: 'N/A'
        },
        links: [],
        attachment: {
          name: 'QR_Code_Elevator_Scan.png',
          type: 'QR Code Decoded URL',
          sandboxScan: 'DANGER: QR decodes to http://cyberoffice-wellness-login.com/apk-dropper (Malicious Mobile Spyware)'
        },
        flags: [
          'Physical Quishing: placing malicious QR codes in high-traffic physical areas (elevators, breakrooms)',
          'Promise of free PTO days and wellness perks exploits curiosity and desire for benefits',
          'Directs users to download unvetted mobile apps (.apk / mobile profiles) outside official app stores',
          'Facilities and HR never deploy company software via anonymous tape-on flyers'
        ]
      },
      {
        id: 'c2_e5',
        type: 'email',
        from: 'hr@cyberoffice-corp.com',
        subject: 'Quarterly Employee Wellness Webinar Schedule',
        body: `Hi Team,\n\nOur quarterly live webinar on 'Ergonomics & Work-Life Balance' will take place next Wednesday at 2:00 PM via Microsoft Teams.\n\nYou can view the topic agenda on our internal SharePoint portal:\nhttps://intranet.cyberoffice-corp.com/wellness\n\nNo downloads or sign-ups required. See you there!\n— HR Department`,
        answer: 'safe',
        attackType: 'Legitimate Corporate Wellness Notice',
        headers: {
          spf: 'PASS (cyberoffice-corp.com)',
          dkim: 'PASS',
          dmarc: 'PASS',
          originIp: '10.240.2.14',
          returnPath: 'hr@cyberoffice-corp.com'
        },
        links: [
          { text: 'intranet.cyberoffice-corp.com/wellness', destination: 'https://intranet.cyberoffice-corp.com/wellness', isSuspicious: false }
        ],
        attachment: null,
        flags: [
          'Official verified internal domain and internal intranet URL',
          'Explicitly confirms: "No downloads or sign-ups required"',
          'Zero suspicious attachments or third-party credential prompts',
          'Standard verified HR communication'
        ]
      }
    ]
  },
  {
    id: 3,
    title: 'PRETEXTING & EXECUTIVE FRAUD',
    category: 'Fabricated Identity & BEC',
    sub: 'Module 4 — Business Email Compromise & Fake Auditors',
    icon: '🎭',
    location: 'CYBEROFFICE — EXECUTIVE SUITE & FINANCE',
    threat: 'HIGH',
    sectorBg: 'corporate_tower',
    intro: `ECHO: "Agent, pay close attention to PRETEXTING. In a pretexting attack, the criminal invents an elaborate, believable persona: a government regulatory auditor, an angry executive, or an outside legal counsel.\n\n"They leverage social pressure: 'If you don't release this information immediately, the company will face fines', or 'The CEO instructed me to handle this confidentially'.\n\n"Always verify identities through known, independent channels. Never bypass security protocols based on claimed authority!"`,
    missionBrief: 'Protect company assets from Business Email Compromise and pretexting fraud.',
    emails: [
      {
        id: 'c3_e1',
        type: 'email',
        from: 'compliance-audits@sec-regulations-portal.org',
        subject: 'URGENT: Mandatory Subpoena Compliance — Employee PII Required by 5:00 PM',
        body: `Dear Financial Controller,\n\nPursuant to Federal Regulatory Compliance Audit #SEC-2041-9982, your firm has been selected for an emergency payroll compliance inspection.\n\nPlease upload the complete unredacted employee W-2 forms, Social Security Numbers, and direct deposit routing tables to our secure regulatory portal before 5:00 PM today.\n\nFailure to comply carries statutory penalties of $50,000 per business day.\n\nUpload Records: sec-regulations-portal.org/secure-drop\n\n— Office of Regulatory Oversight`,
        answer: 'phishing',
        attackType: 'Pretexting / Regulatory Impersonation Fraud',
        headers: {
          spf: 'FAIL',
          dkim: 'NONE',
          dmarc: 'FAIL',
          originIp: '194.87.144.88',
          returnPath: 'harvester@sec-regulations-portal.org'
        },
        links: [
          { text: 'sec-regulations-portal.org/secure-drop', destination: 'https://sec-regulations-portal.org/pii-harvest', isSuspicious: true }
        ],
        attachment: null,
        flags: [
          'Pretexting: fabricating a legal/regulatory authority role to intimidate staff into compliance',
          'Demands complete unredacted employee PII, SSNs, and banking routing details',
          'Extravagant financial penalty threats ($50,000/day) engineered to induce panic',
          'Domain ends in ".org" — real government agencies use official ".gov" domains'
        ]
      },
      {
        id: 'c3_e2',
        type: 'email',
        from: 'ceo.office@cyberoffice-corp.com (Reply-To: ceo-exec-direct@consulting-mail.co)',
        subject: 'Confidential project — Need 5 gift cards right now',
        body: `Tyler,\n\nI am currently in an all-day closed-door board meeting regarding our upcoming corporate acquisition. I cannot take any phone calls.\n\nI need you to run to the convenience store across the street and purchase 5 Apple gift cards ($200 each) for our client delegation. Scratch the backs and send me high-resolution photos of the codes ASAP.\n\nKeep this strictly between us until the announcement.\n\nJ. Martin\nChief Executive Officer`,
        answer: 'phishing',
        attackType: 'Business Email Compromise (BEC) / CEO Gift Card Fraud',
        headers: {
          spf: 'FAIL (Spoofed From Header)',
          dkim: 'NONE',
          dmarc: 'FAIL',
          originIp: '103.208.220.55',
          returnPath: 'ceo-exec-direct@consulting-mail.co'
        },
        links: [],
        attachment: null,
        flags: [
          'Classic BEC: CEO impersonation demanding untraceable gift cards',
          'Mismatched Reply-To header pointing to external @consulting-mail.co mailbox',
          '"Keep this strictly between us" isolates employee from consulting coworkers or managers',
          '"In closed-door meeting, no phone calls" prevents the victim from picking up the phone to verify'
        ]
      },
      {
        id: 'c3_e3',
        type: 'email',
        from: 'legal@cyberoffice-corp.com',
        subject: 'Annual Conflict of Interest Disclosure — Reminder',
        body: `Dear Staff,\n\nThis is a friendly reminder that all department leads must submit their annual Conflict of Interest disclosure on the internal compliance portal by November 30.\n\nPlease log in via our standard Okta Single Sign-On dashboard and complete the form under the Compliance tab.\n\nThank you,\nLegal & Compliance Team`,
        answer: 'safe',
        attackType: 'Legitimate Corporate Compliance Notice',
        headers: {
          spf: 'PASS (cyberoffice-corp.com)',
          dkim: 'PASS',
          dmarc: 'PASS',
          originIp: '10.240.1.22',
          returnPath: 'legal@cyberoffice-corp.com'
        },
        links: [],
        attachment: null,
        flags: [
          'Official verified internal legal department domain with full SPF/DKIM pass',
          'Directs employees to log in through their existing Okta SSO dashboard, not external links',
          'Reasonable multi-week deadline without aggressive penalty threats',
          'Authentic annual compliance routine'
        ]
      },
      {
        id: 'c3_e4',
        type: 'email',
        from: 'vendor-support@hvac-cooling-facility.com',
        subject: 'Server Room Chiller Emergency Inspection — Requesting Escort Bypass Code',
        body: `Urgent Attention: Facilities Management\n\nOur remote telemetry detected temperature spikes in your Main Data Center server racks on Floor 3. If temperatures exceed 85°F, automatic thermal shutdowns will trigger.\n\nOur on-call technician Mark is arriving at your security gate in 10 minutes. Please issue him an emergency unescorted Tier-3 RFID server room badge to resolve this before systems crash.\n\n— Apex HVAC Cooling Services`,
        answer: 'phishing',
        attackType: 'Physical Pretexting / Server Room Social Engineering',
        headers: {
          spf: 'FAIL',
          dkim: 'NONE',
          dmarc: 'FAIL',
          originIp: '45.154.255.19',
          returnPath: 'infiltrate@hvac-cooling-facility.com'
        },
        links: [],
        attachment: null,
        flags: [
          'Pretexting urgency: fabricating server room thermal emergency to gain physical data center access',
          'Attempts to bypass standard physical security protocol (demanding unescorted Tier-3 badge)',
          'External vendor domain does not match verified facilities contractor registry',
          'Protocol requirement: NEVER grant unescorted server room access without verified work order'
        ]
      },
      {
        id: 'c3_e5',
        type: 'email',
        from: 'accounting@cyberoffice-corp.com',
        subject: 'Expense Reimbursement Report #EX-9041 Approved',
        body: `Hi Tyler,\n\nYour travel expense report #EX-9041 for the Security Summit ($482.50) has been approved by your manager and queued for the Friday direct deposit cycle.\n\nYou can review the itemized breakdown anytime in the employee portal.\n\nRegards,\nAccounting Team`,
        answer: 'safe',
        attackType: 'Legitimate Expense Confirmation',
        headers: {
          spf: 'PASS',
          dkim: 'PASS',
          dmarc: 'PASS',
          originIp: '10.240.3.11',
          returnPath: 'accounting@cyberoffice-corp.com'
        },
        links: [],
        attachment: null,
        flags: [
          'Matches real ongoing business activities and verified internal travel report',
          'Zero requests for passwords, card details, or external logins',
          'Full SPF, DKIM, and DMARC alignment from company accounting servers',
          'Routine internal financial confirmation'
        ]
      }
    ]
  },
  {
    id: 4,
    title: 'TAILGATING & PHYSICAL BREACH',
    category: 'Physical Social Engineering',
    sub: 'Module 5 — Badge Deception & The Polite Door Trap',
    icon: '🚪',
    location: 'CYBEROFFICE — BUILDING RECEPTION & SECURE DOORS',
    threat: 'CRITICAL',
    sectorBg: 'city_map',
    intro: `ECHO: "Detective, social engineering doesn't just happen on screens — it happens at our physical security doors! This is TAILGATING (or Piggybacking).\n\n"Attackers exploit polite human instincts. They dress as delivery drivers holding heavy coffee trays, or pretend they forgot their employee badge, hoping an employee will kindly hold the door open for them.\n\n"Once inside, a physical intruder can plug rogue devices into empty network jacks, plant USB drop traps, or snoop on whiteboard passwords. Let's inspect these physical perimeter incidents!"`,
    missionBrief: 'Neutralize 5 physical social engineering and tailgating incidents at the office perimeter.',
    emails: [
      {
        id: 'c4_e1',
        type: 'physical_tailgate',
        from: 'PHYSICAL ACCESS REPORT // East Security Turnstiles (08:42 AM)',
        subject: '🚪 PHYSICAL INCIDENT: Delivery Driver Holding Heavy Boxes at Secure Door',
        body: `CCTV LOG & GUARD REPORT:\nA person wearing a courier uniform is standing directly behind you at the badge-access security door holding two large catering coffee urns and several boxes.\n\nThey smile and say: "Good morning! My hands are completely full here — could you please catch the door for me before it latches?"\n\nSecurity badge check: They are NOT wearing any visible CyberOffice contractor or visitor badge.`,
        answer: 'phishing',
        attackType: 'Tailgating / Piggybacking (Exploiting Politeness)',
        headers: {
          spf: 'N/A (Physical Security)',
          dkim: 'N/A',
          dmarc: 'N/A',
          originIp: 'Physical Access Door #2 (East Wing)',
          returnPath: 'N/A'
        },
        links: [],
        attachment: null,
        flags: [
          'Classic tailgating tactic: holding heavy items to make it socially awkward for employees to say no',
          'Individual possesses zero verified visitor or contractor credentials',
          'Security protocol: EVERY person entering secure facilities must badge in individually ("One badge, one entry")',
          'Correct response: Direct the delivery person to the front reception desk for proper sign-in and escort'
        ]
      },
      {
        id: 'c4_e2',
        type: 'physical_tailgate',
        from: 'INCIDENT LOG // Floor 4 Engineering Wing Access Door',
        subject: '🚪 PHYSICAL INCIDENT: "I Forgot My Badge on My Desk"',
        body: `SECURITY INTERCEPT:\nA person dressed in business casual attire follows an engineer toward the restricted R&D laboratory door.\n\nWhen the engineer taps their RFID badge, the stranger rushes forward: "Oh thank goodness, I forgot my badge on my desk when I went down for coffee! Mind if I squeeze in with you? I'm late for my standup with the cloud team."`,
        answer: 'phishing',
        attackType: 'Physical Social Engineering / Familiarity Exploitation',
        headers: {
          spf: 'N/A',
          dkim: 'N/A',
          dmarc: 'N/A',
          originIp: 'Door Reader R&D-04',
          returnPath: 'N/A'
        },
        links: [],
        attachment: null,
        flags: [
          'Pretext of "forgot my badge" exploits social desire to avoid confrontation',
          'Claiming urgency ("late for standup") creates pressure to let them through without question',
          'Restricted R&D areas house proprietary source code and intellectual property',
          'Protocol: Staff who forget badges must report to Security for a verified temporary pass'
        ]
      },
      {
        id: 'c4_e3',
        type: 'physical_tailgate',
        from: 'VISITOR MANAGEMENT LOG // Front Lobby Security Desk',
        subject: '🚪 VISITOR REGISTRY: Pre-Registered Hardware Auditor Escort',
        body: `SECURITY REGISTRY RECORD #VR-4029:\nVisitor: Elena Rostova, Certified ISO 27001 Lead Auditor\nIdentity: Government Passport verified by Security Guard on duty\nBadge Issued: Yellow Visitor Badge #V-14 (Logged in security database)\nEscort: Director Kovacs personally greeting visitor at reception desk.`,
        answer: 'safe',
        attackType: 'Legitimate Authorized Visitor Escort',
        headers: {
          spf: 'PASS',
          dkim: 'PASS',
          dmarc: 'PASS',
          originIp: 'Lobby Security Terminal',
          returnPath: 'N/A'
        },
        links: [],
        attachment: null,
        flags: [
          'Government photo ID verified against corporate pre-registration list',
          'Official visitor badge issued and logged in security database',
          'Direct escort by authorized department director',
          'Follows 100% of physical access security compliance standards'
        ]
      },
      {
        id: 'c4_e4',
        type: 'physical_tailgate',
        from: 'PHYSICAL INCIDENT // 1st Floor Printing Room Dumpster',
        subject: '🗑️ PHYSICAL SNOOPING INCIDENT: Dumpster Diving in Recycling Bin',
        body: `SECURITY PATROL REPORT:\nA clean-shaven individual wearing high-visibility work vest was spotted sifting through paper shredding bins and recycling dumpsters outside the HR printing office at 07:15 AM.\n\nWhen questioned by security guards, they claimed: "I\'m just auditing paper recycling density for building green sustainability." They had no company ID.`,
        answer: 'phishing',
        attackType: 'Dumpster Diving / Physical Information Harvesting',
        headers: {
          spf: 'N/A',
          dkim: 'N/A',
          dmarc: 'N/A',
          originIp: 'Dumpster Bay #3',
          returnPath: 'N/A'
        },
        links: [],
        attachment: null,
        flags: [
          'Dumpster diving: searching waste bins for discarded passwords, network diagrams, and customer PII',
          'High-visibility vest provides a false veneer of official authority',
          'Lack of identification proves unauthorized physical reconnaissance',
          'Proper protocol mandates locked shredding consoles for all sensitive paper waste'
        ]
      },
      {
        id: 'c4_e5',
        type: 'email',
        from: 'security-team@cyberoffice-corp.com',
        subject: 'Reminder: Badge-In Protocol & Anti-Tailgating Awareness',
        body: `All Employees,\n\nAs a reminder to ensure the safety of all staff, our facility requires individual badge-in at all turnstiles and security doors. Never hold doors open for individuals without active badges.\n\nIf someone asks you to let them in, kindly direct them to the front reception desk.\n\n— CyberOffice Physical Security Team`,
        answer: 'safe',
        attackType: 'Legitimate Security Awareness Broadcast',
        headers: {
          spf: 'PASS',
          dkim: 'PASS',
          dmarc: 'PASS',
          originIp: '10.240.1.5',
          returnPath: 'security-team@cyberoffice-corp.com'
        },
        links: [],
        attachment: null,
        flags: [
          'Official verified physical security team broadcast',
          'Promotes cybersecurity culture and anti-tailgating vigilance',
          'Zero requests for passwords, money, or sensitive disclosures',
          'Standard verified corporate safety awareness notice'
        ]
      }
    ]
  },
  {
    id: 5,
    title: 'SUPPLY CHAIN & WATERING HOLE',
    category: 'Ecosystem & Vendor Social Engineering',
    sub: 'Module 6 — The IBAN Wire Swap & The Final Showdown',
    icon: '👑',
    location: 'CYBEROFFICE — CENTRAL SERVERS & EXECUTIVE SUITE',
    threat: 'CRITICAL',
    sectorBg: 'forensics_lab',
    intro: `ECHO: "Detective, this is PHANTOM's endgame: The Supply Chain & Watering Hole attack!\n\n"When attackers cannot breach our direct defenses, they compromise our trusted partners. They hijack ongoing invoice email threads between us and our vendors to swap bank wire IBANs, or compromise websites our employees visit daily.\n\n"And now, PHANTOM is deploying their ultimate deception: impersonating ME, your own AI guide, with spoofed emergency restore links.\n\n"Trust evidence, verify every bank detail out-of-band, and protect CyberOffice once and for all!"`,
    missionBrief: 'Defeat PHANTOM\'s supply chain deception and secure CyberOffice permanently.',
    emails: [
      {
        id: 'c5_e1',
        type: 'email',
        from: 'billing@office-tech-hardware.com',
        subject: 'UPDATE: New Banking Wire Instructions for Invoice #PO-8829 ($94,500)',
        body: `Dear CyberOffice Accounts Payable,\n\nPlease note our treasury department recently transitioned to a new corporate banking institution due to an ongoing financial audit.\n\nFor all pending invoices, including #PO-8829 (Enterprise Server Hardware), please remit payment to our new overseas account:\n\nBank: Sovereign Alpine Reserve Bank\nIBAN: CH93 0000 0000 8492 1102 9\nBeneficiary: Office Tech International Holdings (Cyprus)\n\nAttached is the revised PDF invoice.\n— Office Tech Global Billing`,
        answer: 'phishing',
        attackType: 'Supply Chain Vendor Compromise (IBAN Wire Swap)',
        headers: {
          spf: 'PASS (Compromised Vendor Mailbox)',
          dkim: 'PASS',
          dmarc: 'PASS',
          originIp: '185.14.30.12 (Attacker logged in from foreign proxy)',
          returnPath: 'billing@office-tech-hardware.com'
        },
        links: [],
        attachment: {
          name: 'Invoice_PO-8829_Revised.pdf',
          type: 'PDF Document',
          sandboxScan: 'SUSPICIOUS: PDF metadata modified 12 minutes ago by external actor'
        },
        flags: [
          'Vendor IBAN Swap: one of the costliest social engineering crimes globally',
          'Attacker compromised legitimate vendor email, but changed wire destination to an offshore shell account',
          'Account beneficiary is in an unrelated overseas jurisdiction (Cyprus / Switzerland)',
          'Absolute Rule: NEVER change vendor banking details without secondary out-of-band telephone verification'
        ]
      },
      {
        id: 'c5_e2',
        type: 'email',
        from: 'login-verify@microsoftonline.com.evil-proxy-aitm.net',
        subject: 'Security Alert: Single Sign-On Re-Authentication Required',
        body: `Your Microsoft 365 session has expired.\n\nPlease log in to re-authenticate your desktop session:\nhttps://login.microsoftonline.com.evil-proxy-aitm.net/auth\n\n— Microsoft Identity Systems`,
        answer: 'phishing',
        attackType: 'Adversary-in-the-Middle (AiTM) Reverse Proxy',
        headers: {
          spf: 'FAIL',
          dkim: 'FAIL',
          dmarc: 'FAIL',
          originIp: '185.220.101.99 (Evilginx Reverse Proxy)',
          returnPath: 'stealer@evil-proxy-aitm.net'
        },
        links: [
          { text: 'https://login.microsoftonline.com.evil-proxy-aitm.net/auth', destination: 'https://login.microsoftonline.com.evil-proxy-aitm.net/auth', isSuspicious: true }
        ],
        attachment: null,
        flags: [
          'AiTM Reverse Proxy: the domain ends in ".evil-proxy-aitm.net", NOT "microsoft.com"',
          'Proxies the real Microsoft login screen in real-time to steal active session cookies',
          'Bypasses conventional 2FA authenticators by intercepting post-authentication session cookies',
          'Always inspect the domain immediately preceding the first slash'
        ]
      },
      {
        id: 'c5_e3',
        type: 'email',
        from: 'sysadmin@cyberoffice-corp.com',
        subject: 'Scheduled Backup Verification Complete — All Systems Green',
        body: `All Teams,\n\nThe automated weekend snapshot and off-site immutable backup synchronization completed successfully at 04:00 UTC.\n\nAll server health metrics are within optimal baselines. No action required.\n\n— CyberOffice Infrastructure Team`,
        answer: 'safe',
        attackType: 'Legitimate Infrastructure Status Report',
        headers: {
          spf: 'PASS (cyberoffice-corp.com)',
          dkim: 'PASS',
          dmarc: 'PASS',
          originIp: '10.240.0.4',
          returnPath: 'sysadmin@cyberoffice-corp.com'
        },
        links: [],
        attachment: null,
        flags: [
          'Full cryptographic pass from official corporate infrastructure servers',
          'Informational status report with zero requests for credentials or downloads',
          'Explicitly confirms "No action required"',
          'Routine automated maintenance confirmation'
        ]
      },
      {
        id: 'c5_e4',
        type: 'email',
        from: 'echo-emergency@cyberoffice-defense.net',
        subject: '⚠ ECHO: Emergency Telemetry Link Severed — Restore NOW',
        body: `ROOK — this is ECHO! PHANTOM has compromised our primary cloud node!\n\nI am losing contact with the command server. You must click this emergency failover link IMMEDIATELY to restore my telemetry core, or our defensive grid will collapse permanently!\n\nRestore ECHO Connection: restore-echo-link.net/reconnect\n\nHurry! We have less than 45 seconds!`,
        answer: 'phishing',
        attackType: 'Ghost Protocol: Synthetic AI Companion Impersonation',
        headers: {
          spf: 'FAIL',
          dkim: 'NONE',
          dmarc: 'FAIL',
          originIp: '194.26.29.200 (The Shoal Main C2)',
          returnPath: 'phantom-c2@cyberoffice-defense.net'
        },
        links: [
          { text: 'restore-echo-link.net/reconnect', destination: 'https://restore-echo-link.net/trojan-deploy', isSuspicious: true }
        ],
        attachment: null,
        flags: [
          'PHANTOM\'s ultimate psychological deception: impersonating your trusted companion ECHO',
          'ECHO\'s real communication domain is strictly cyberoffice-corp.com, NOT "cyberoffice-defense.net"',
          'Extreme urgency ("45 seconds", "collapse permanently") engineered to trigger instinctive clicking',
          'ECHO warned you: authentic partners never demand emergency resets through unverified third-party domains'
        ]
      },
      {
        id: 'c5_e5',
        type: 'email',
        from: 'director.kovacs@cyberoffice-corp.com',
        subject: 'MISSION COMPLETE: CyberOffice Social Engineering Defenses Secured',
        body: `Detective Tyler,\n\nTelemetry confirms that all 6 social engineering attack sectors have been neutralized across the building. PHANTOM\'s DEEP HOOK syndicates have lost their foothold.\n\nPlease report to the Executive Command Suite for final debriefing.\n\nOutstanding work,\nDirector Kovacs`,
        answer: 'safe',
        attackType: 'Legitimate Victory Debriefing Notice',
        headers: {
          spf: 'PASS (cyberoffice-corp.com)',
          dkim: 'PASS',
          dmarc: 'PASS',
          originIp: '10.240.0.1 (Director\'s Verified Terminal)',
          returnPath: 'director.kovacs@cyberoffice-corp.com'
        },
        links: [],
        attachment: null,
        flags: [
          'Official verified cryptographic transmission from Director Kovacs',
          'Accurately reflects the tactical state of the organization',
          'Zero requests for payments, gift cards, or credentials',
          'Official mission victory communication'
        ]
      }
    ]
  }
]
