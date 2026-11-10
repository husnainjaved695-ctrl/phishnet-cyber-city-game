// Expanded Comprehensive Chapters with 6 Attack Types
// Real-world cyber threat vectors with full forensic inspection telemetry

export const CHAPTERS = [
  {
    id: 0,
    title: 'ROOKIE INBOX',
    sub: 'First Contact — Mass Phishing & Urgency Traps',
    icon: '📥',
    location: 'SECTOR 1 — CIVILIAN DISTRICT',
    threat: 'LOW',
    sectorBg: 'city_map',
    intro: `ECHO: "First intercept, Agent. PHANTOM starts every campaign with a rookie wave — low-effort, high-volume mass phishing. Lottery wins, fake suspensions, delivery scams. They blanket the city hoping someone panics and clicks.\n\n"Don't laugh at how obvious they look. Thousands of people fall for these every day. Learn why — because PHANTOM is already writing their harder version.\n\nFocus on three things: the sender domain, the urgency language, and what they're asking you to DO. You can also use your new FORENSIC TOOLS (Header & URL Inspector) to inspect hidden fingerprints."`,
    missionBrief: 'Intercept 5 civilian emails. Stop PHANTOM\'s rookie wave from breaching civilian systems.',
    emails: [
      {
        id: 'c0_e1',
        from: 'claims-dept@intl-lottery-winners.biz',
        subject: "🎉 YOU'VE WON $1,000,000 CASH PRIZE!!!",
        body: `Dear Winner,\n\nCongratulations! Your email has been selected in our INTERNATIONAL LOTTERY DRAW to receive $1,000,000 in verified funds.\n\nTo claim your prize, reply within 24 HOURS with your full name, address, and a processing fee of $150 via gift card. Delay means forfeiture.\n\nAct now — clock is running.\n\nInternational Prize Coordination Bureau`,
        answer: 'phishing',
        attackType: 'Mass Phishing / Advance Fee Scam',
        headers: {
          spf: 'FAIL: SoftFail (domain not authorized)',
          dkim: 'NONE (signature missing)',
          dmarc: 'FAIL',
          originIp: '185.220.101.5 (Known Bulletproof Host)',
          returnPath: 'bounce-trap@intl-lottery-winners.biz'
        },
        links: [
          { text: 'Claim Prize Now', destination: 'http://intl-lottery-winners.biz/claim?id=992', isSuspicious: true }
        ],
        attachment: null,
        flags: [
          'Prize you never entered — classic psychological lure to trigger greed over caution',
          'Artificial 24-hour deadline designed to induce cognitive rush',
          'Sender domain is ".biz" — no legitimate lottery uses this TLD',
          '"Processing fee via gift card" — gift cards are non-refundable and untraceable'
        ]
      },
      {
        id: 'c0_e2',
        from: 'security@paypa1-alerts.com',
        subject: 'URGENT: Your Account Will Be Suspended in 24 Hours',
        body: `Dear Customer,\n\nWe detected unusual activity on your PayPal account. Immediate action is required to prevent permanent suspension.\n\nYour window to act: 24 hours.\n\nClick here to verify: paypa1-alerts.com/verify-now\n\n— PayPal Security Team`,
        answer: 'phishing',
        attackType: 'Typosquatting & Fear Bait',
        headers: {
          spf: 'FAIL',
          dkim: 'FAIL',
          dmarc: 'FAIL',
          originIp: '45.154.255.89 (Russia / Suspicious ASN)',
          returnPath: 'harvester@paypa1-alerts.com'
        },
        links: [
          { text: 'paypa1-alerts.com/verify-now', destination: 'https://paypa1-alerts.com/credential-harvest', isSuspicious: true }
        ],
        attachment: null,
        flags: [
          '"paypa1" — the number 1 replacing the letter L (Typo-squatting)',
          '"Dear Customer" — real financial institutions address you by your verified name',
          'Threat of account suspension within 24 hours creates manufactured panic',
          'Domain is completely separated from legitimate paypal.com'
        ]
      },
      {
        id: 'c0_e3',
        from: 'sarah.chen@cybercity-defense.gov',
        subject: 'Team lunch this Friday?',
        body: `Hey Tyler!\n\nA few of us from the forensic lab are grabbing lunch at the ramen shop down the block on Friday around 12:30 if you want to join. No pressure, just let me know so I can reserve a table.\n\n— Sarah`,
        answer: 'safe',
        attackType: 'Legitimate Workplace Communication',
        headers: {
          spf: 'PASS (cybercity-defense.gov)',
          dkim: 'PASS',
          dmarc: 'PASS',
          originIp: '10.241.4.12 (CCDU Internal Relay)',
          returnPath: 'sarah.chen@cybercity-defense.gov'
        },
        links: [],
        attachment: null,
        flags: [
          'Sender matches official internal organizational domain',
          'Friendly, low-stakes tone — zero requests, links, or attachments',
          'No financial asks, zero panic, zero urgency',
          'Matches authentic peer workplace communication'
        ]
      },
      {
        id: 'c0_e4',
        from: 'delivery@usps-tracking-update.net',
        subject: 'FINAL NOTICE: Your Package Could Not Be Delivered',
        body: `We attempted delivery of your package at 10:42 AM. No one was available to receive.\n\nTo reschedule: confirm your address and pay a redelivery fee of $2.99 within 48 hours.\n\nFail to act and your item will be returned to sender.\n\nConfirm here: usps-tracking-update.net/reschedule`,
        answer: 'phishing',
        attackType: 'Smishing / Postal Fee Harvesting',
        headers: {
          spf: 'FAIL',
          dkim: 'NONE',
          dmarc: 'FAIL',
          originIp: '194.26.29.112 (Foreign Proxy)',
          returnPath: 'bounce@usps-tracking-update.net'
        },
        links: [
          { text: 'usps-tracking-update.net/reschedule', destination: 'https://usps-tracking-update.net/creditcard-form', isSuspicious: true }
        ],
        attachment: null,
        flags: [
          'USPS official domain is usps.com, not a ".net" lookalike',
          'Small $2.99 fee is a gateway to harvest credit card numbers and CVV codes',
          'No package tracking number or recipient name is supplied',
          'Vague delivery notification with artificial expiration window'
        ]
      },
      {
        id: 'c0_e5',
        from: 'appointments@brightsmiledental.com',
        subject: 'Reminder: Your Appointment Tomorrow at 2:00 PM',
        body: `Hi Tyler,\n\nThis is a friendly reminder of your routine dental checkup tomorrow at 2:00 PM with Dr. Alvarez.\n\nIf you need to reschedule, please reply to this email or call us at (555) 204-1820.\n\nSee you soon!\n— Bright Smile Dental`,
        answer: 'safe',
        attackType: 'Legitimate Appointment Notice',
        headers: {
          spf: 'PASS',
          dkim: 'PASS',
          dmarc: 'PASS',
          originIp: '198.51.100.22 (Legitimate Healthcare Provider)',
          returnPath: 'notifications@brightsmiledental.com'
        },
        links: [],
        attachment: null,
        flags: [
          'Legitimate sender domain matching the dental clinic',
          'Addresses recipient directly by first name',
          'Zero suspicious links or credential asks',
          'Offers standard telephone and email reply options'
        ]
      }
    ]
  },
  {
    id: 1,
    title: 'THE IMPERSONATORS',
    sub: 'PHANTOM Clones the Brands You Trust',
    icon: '🎭',
    location: 'SECTOR 2 — CORPORATE DISTRICT',
    threat: 'MEDIUM',
    sectorBg: 'corporate_tower',
    intro: `ECHO: "PHANTOM upgraded DEEP HOOK. This wave is different, Agent — they're wearing masks now. Microsoft. Amazon. Your own internal IT department. Every email looks real because they copied the exact CSS, logos, and typography.\n\n"Your edge: attackers can copy pixels, but they cannot forge cryptographic domains. Read every domain letter by letter, and use the URL Sandbox in your CyberDeck. One swapped character or rogue subdomain is the tell.\n\n"Eight corporate accounts were compromised last night. Don't let them breach this perimeter."`,
    missionBrief: 'PHANTOM\'s brand impersonation campaign is active. Unmask 5 spoofed corporate emails.',
    emails: [
      {
        id: 'c1_e1',
        from: 'no-reply@microsft-security.com',
        subject: 'Microsoft: Unusual Sign-In Activity Detected',
        body: `We noticed a new sign-in to your Microsoft 365 account from an unrecognized IP in Eastern Europe.\n\nIf this wasn't you, secure your account immediately.\n\nConfirm Your Identity: microsft-security.com/auth-verify\n\n— Microsoft Security Team`,
        answer: 'phishing',
        attackType: 'Brand Impersonation / Credential Harvester',
        headers: {
          spf: 'FAIL (not microsoft.com)',
          dkim: 'NONE',
          dmarc: 'FAIL',
          originIp: '185.196.220.14',
          returnPath: 'collect@microsft-security.com'
        },
        links: [
          { text: 'Confirm Your Identity', destination: 'https://microsft-security.com/auth-verify', isSuspicious: true }
        ],
        attachment: null,
        flags: [
          '"microsft" — missing the letter "o" (classic typosquatting)',
          'Real Microsoft notifications originate strictly from @microsoft.com',
          'Vague alert lacks device name, browser user-agent, or exact timestamp',
          'Urgency engineered to force quick clicking before checking URL'
        ]
      },
      {
        id: 'c1_e2',
        from: 'billing@amazon-payments-support.com',
        subject: 'Invoice #48213 — Payment Overdue — Action Required',
        body: `Your recent Amazon order payment has failed.\n\nPlease review the attached invoice (Invoice_48213.zip) and update your payment method within 24 hours to avoid order cancellation and account suspension.\n\n— Amazon Billing Support`,
        answer: 'phishing',
        attackType: 'Malware Dropper / Archive Lure',
        headers: {
          spf: 'FAIL',
          dkim: 'FAIL',
          dmarc: 'FAIL',
          originIp: '91.240.118.42',
          returnPath: 'dropper@amazon-payments-support.com'
        },
        links: [],
        attachment: {
          name: 'Invoice_48213.zip',
          type: 'Compressed Archive (ZIP)',
          sandboxScan: 'MALICIOUS: Contains obfuscated VBScript Trojan Downloader'
        },
        flags: [
          'Amazon official domain is amazon.com, not amazon-payments-support.com',
          'Invoices delivered as .zip archives are classic malware delivery containers',
          'Legitimate Amazon accounts handle billing through the official app dashboard',
          'Manufactured 24-hour urgency coupled with account cancellation threat'
        ]
      },
      {
        id: 'c1_e3',
        from: 'account-security@dropbox.com',
        subject: 'Dropbox: Password Reset Confirmation',
        body: `Hi Tyler,\n\nYou recently requested a password reset for your Dropbox account.\n\nIf you made this request, no further action is needed. Your password has NOT been changed.\n\nIf you did not request this reset, you can safely ignore this email.\n\n— The Dropbox Team`,
        answer: 'safe',
        attackType: 'Authentic Security Notification',
        headers: {
          spf: 'PASS (dropbox.com)',
          dkim: 'PASS',
          dmarc: 'PASS',
          originIp: '162.125.64.1 (Dropbox NetBlocks)',
          returnPath: 'no-reply@dropbox.com'
        },
        links: [],
        attachment: null,
        flags: [
          'Sender domain matches official verified dropbox.com domain',
          'Zero panic CTAs or urgent countdown clocks',
          'Explicitly reassures user that account remains safe if ignored',
          'Standard informational audit notification'
        ]
      },
      {
        id: 'c1_e4',
        from: 'it-support@company-helpdesk-secure.com',
        subject: 'IT DEPT: Mandatory Password Update — 2 Hours Remaining',
        body: `All company employees are required to update their account passwords immediately due to a critical security incident detected on our network.\n\nFailure to comply within 2 hours will result in PERMANENT account lockout.\n\nUpdate Password Now: company-helpdesk-secure.com/portal\n\n— IT Security Operations`,
        answer: 'phishing',
        attackType: 'Internal IT Impersonation',
        headers: {
          spf: 'FAIL',
          dkim: 'NONE',
          dmarc: 'FAIL',
          originIp: '195.123.244.9',
          returnPath: 'admin@company-helpdesk-secure.com'
        },
        links: [
          { text: 'company-helpdesk-secure.com/portal', destination: 'https://company-helpdesk-secure.com/portal', isSuspicious: true }
        ],
        attachment: null,
        flags: [
          'External lookalike domain — not internal company intranet',
          'Extreme 2-hour deadline designed to trigger adrenaline over reason',
          '"Permanent lockout" threat is classic social engineering intimidation',
          'Legitimate IT departments never force resets via external unverified portals'
        ]
      },
      {
        id: 'c1_e5',
        from: 'no-reply@zoom.us',
        subject: 'Your Zoom Cloud Recording is Ready',
        body: `Hi Tyler,\n\nYour cloud recording for 'CCDU Weekly Cyber Defense Sync' is now available.\n\nYou can view or download it from your Zoom account for the next 30 days.\n\n— The Zoom Team`,
        answer: 'safe',
        attackType: 'Legitimate Cloud Notification',
        headers: {
          spf: 'PASS (zoom.us)',
          dkim: 'PASS',
          dmarc: 'PASS',
          originIp: '170.114.52.10',
          returnPath: 'no-reply@zoom.us'
        },
        links: [
          { text: 'View Recording', destination: 'https://zoom.us/rec/share/abc123xyz', isSuspicious: false }
        ],
        attachment: null,
        flags: [
          'Sender and link match zoom.us official domain',
          'Routine automated recording notice',
          'Zero requests for passwords or credit card credentials',
          'Matches standard SaaS notification format'
        ]
      }
    ]
  },
  {
    id: 2,
    title: 'SPEAR & WHALE',
    sub: 'Targeted Infiltration — BEC & Weaponized Macros',
    icon: '🎯',
    location: 'SECTOR 3 — EXECUTIVE TOWERS',
    threat: 'HIGH',
    sectorBg: 'corporate_tower',
    intro: `ECHO: "Agent — take a breath. This wave is bespoke. PHANTOM scraped public filings, LinkedIn rosters, and conference attendance logs. They know our names, our leadership hierarchy, and our project codenames.\n\n"This is Spear Phishing and Business Email Compromise (BEC). The sender line will say 'Director Kovacs' or 'CEO Martin', and the ask will sound urgent and confidential: 'Wire funds immediately', or 'Enable macros to read this contract'.\n\n"The truth is in the headers: inspect the Return-Path and reply-to fields. The display name can lie, but cryptographic authentication cannot."`,
    missionBrief: 'Neutralize 5 targeted executive spear-phishing attacks before funds are compromised.',
    emails: [
      {
        id: 'c2_e1',
        from: 'j.martin.ceo@yourcompany.com (Reply-to: exec-j.martin@outlook-mail.co)',
        subject: 'Quick favor before I board — very urgent',
        body: `Tyler,\n\nAbout to board my flight to Tokyo. No time to call but I need you to purchase 5 Apple gift cards ($200 each) for an emergency client dinner presentation — it's sensitive, please keep this strictly between us.\n\nEmail me the card codes as soon as you have them. I will expense it as soon as I touch down.\n\nThanks — you\'re saving my life here.\nJ. Martin, CEO`,
        answer: 'phishing',
        attackType: 'Executive Impersonation (CEO Fraud / BEC)',
        headers: {
          spf: 'FAIL (Spoofed From header)',
          dkim: 'NONE',
          dmarc: 'FAIL',
          originIp: '103.208.220.19',
          returnPath: 'exec-j.martin@outlook-mail.co'
        },
        links: [],
        attachment: null,
        flags: [
          'Mismatched Reply-To header pointing to external outlook-mail.co address',
          'Request for untraceable gift cards is the single biggest BEC hallmark',
          '"Keep this strictly between us" isolates victim from company verification channels',
          '"About to board flight" provides a manufactured excuse for why phone calls cannot be taken'
        ]
      },
      {
        id: 'c2_e2',
        from: 'legal@ccdu-contracts-portal.net',
        subject: 'Re: Confidential Mutual NDA — Final Execution Copy',
        body: `Please review and digitally countersign the attached legal agreement (NDA_Execution_v4.docm) before 5:00 PM today.\n\nNote: Because this file contains secure digital notarization macros, you must click 'Enable Content / Enable Macros' when prompted by Word to execute.\n\n— Legal & Compliance Department`,
        answer: 'phishing',
        attackType: 'Weaponized Macro Document (.docm)',
        headers: {
          spf: 'FAIL',
          dkim: 'NONE',
          dmarc: 'FAIL',
          originIp: '185.244.25.101',
          returnPath: 'dropper@ccdu-contracts-portal.net'
        },
        links: [],
        attachment: {
          name: 'NDA_Execution_v4.docm',
          type: 'Macro-Enabled Word Document',
          sandboxScan: 'CRITICAL: Embedded VBA macro drops PowerShell reverse shell payload'
        },
        flags: [
          '.docm extensions indicate macro-enabled files — standard attack vector for malware droppers',
          'Explicit instruction to "Enable Macros" is how attackers bypass Word sandbox defenses',
          '"Re:" prefix manufactured to simulate an ongoing conversation thread',
          'Sender domain is an unverified external third-party domain'
        ]
      },
      {
        id: 'c2_e3',
        from: 'director.kovacs@cybercity-defense.gov',
        subject: 'Q3 Incident Response Review — Thursday Agenda',
        body: `Tyler,\n\nAttached is the agenda draft for Thursday\'s IR debrief with the City Council. Take a look when you have a free minute and let me know if you want to add the recent Quishing telemetry to the slide deck.\n\nNo rush on this.\n\n— Kovacs`,
        answer: 'safe',
        attackType: 'Authentic Internal Briefing',
        headers: {
          spf: 'PASS (cybercity-defense.gov)',
          dkim: 'PASS',
          dmarc: 'PASS',
          originIp: '10.241.0.1 (Director\'s Direct Terminal)',
          returnPath: 'director.kovacs@cybercity-defense.gov'
        },
        links: [],
        attachment: {
          name: 'IR_Review_Agenda.pdf',
          type: 'Standard Adobe PDF Document',
          sandboxScan: 'CLEAN: No scripts, no external URI callbacks detected'
        },
        flags: [
          'Sender and cryptographic headers match Director Kovacs\' verified terminal',
          'Attached document is a clean PDF without active script payloads',
          '"No rush on this" — opposite of artificial panic engineering',
          'References authentic internal departmental matters'
        ]
      },
      {
        id: 'c2_e4',
        from: 'payroll-benefits@yourcompany-portal.org',
        subject: 'MANDATORY: 2041 Health Coverage Re-Enrollment Required',
        body: `Dear Colleague,\n\nDue to our mid-year benefits migration, all employees must log in to the benefits portal before end of business today to verify dependents. Failure to re-enroll will result in coverage termination on Friday.\n\nAccess Portal: yourcompany-portal.org/login\n\n— Human Resources`,
        answer: 'phishing',
        attackType: 'HR Benefits Fear Lure',
        headers: {
          spf: 'FAIL',
          dkim: 'NONE',
          dmarc: 'FAIL',
          originIp: '94.156.65.18',
          returnPath: 'phish@yourcompany-portal.org'
        },
        links: [
          { text: 'yourcompany-portal.org/login', destination: 'https://yourcompany-portal.org/harvest', isSuspicious: true }
        ],
        attachment: null,
        flags: [
          'Domain ends in .org instead of verified corporate domain',
          'Threatening loss of medical healthcare coverage is an extreme emotional manipulator',
          'Same-day deadline with zero prior notice from company management',
          'Directs users to enter corporate credentials on an external website'
        ]
      },
      {
        id: 'c2_e5',
        from: 'alex.rivera@infosec-conference.org',
        subject: 'Great chatting about defensive rate-limiting in Berlin!',
        body: `Hi Tyler,\n\nReally enjoyed our discussion after the API Security panel last week. You made a great point about token buckets vs leaky buckets for DDOS mitigation.\n\nWould love to connect on LinkedIn when you have a moment. Catch you at the next summit!\n\nBest,\nAlex Rivera\nSenior Security Researcher`,
        answer: 'safe',
        attackType: 'Legitimate Professional Networking',
        headers: {
          spf: 'PASS',
          dkim: 'PASS',
          dmarc: 'PASS',
          originIp: '198.51.100.44',
          returnPath: 'alex.rivera@infosec-conference.org'
        },
        links: [],
        attachment: null,
        flags: [
          'Specific, verifiable context regarding an actual event',
          'Zero requests for passwords, money, or software installations',
          'Completely relaxed, non-urgent tone',
          'Legitimate networking email'
        ]
      }
    ]
  },
  {
    id: 3,
    title: 'QUISHING & SMISHING',
    sub: 'Mobile Attack Vectors — QR Codes & MFA Push Traps',
    icon: '📱',
    location: 'SECTOR 4 — METRO TECH UNIVERSITY',
    threat: 'HIGH',
    sectorBg: 'university',
    intro: `ECHO: "Alert! PHANTOM has bypassed traditional desktop mail gateways. They know enterprise spam filters inspect text and URLs — so they began embedding links inside QR CODES (Quishing) and sending urgent SMS alerts (Smishing).\n\n"When a user scans a QR code with their personal phone, corporate network protections are bypassed. The phone opens an uninspected phishing page.\n\n"Inspect the QR code in our sandbox scanner, examine the destination IP, and beware of MFA push bombing traps. Students and faculty in Sector 4 are getting hit right now."`,
    missionBrief: 'Neutralize 5 modern Quishing and mobile social engineering attacks across the campus network.',
    emails: [
      {
        id: 'c3_e1',
        from: 'mfa-security@university-authenticator.net',
        subject: 'Action Required: Upgrade to 2FA Authenticator v2.4',
        body: `Dear Faculty & Students,\n\nTo comply with new cybersecurity mandates, all campus users must migrate their Multi-Factor Authenticator.\n\nScan the QR code below using your mobile camera or Authenticator app to bind your device.\n\n[ QR_CODE_AUTHENTICATOR_SETUP.PNG ]\n\nDo not share this QR code with anyone.\n— IT Identity & Access Services`,
        answer: 'phishing',
        attackType: 'Quishing (QR Code Phishing)',
        headers: {
          spf: 'FAIL',
          dkim: 'NONE',
          dmarc: 'FAIL',
          originIp: '185.174.136.21',
          returnPath: 'harvest@university-authenticator.net'
        },
        links: [],
        attachment: {
          name: 'QR_Authenticator_Setup.png',
          type: 'Image (PNG QR Code)',
          sandboxScan: 'DANGER: QR decodes to http://university-authenticator.net/session-hijack'
        },
        flags: [
          'QR code in email shifts the attack from protected PC to an unmanaged smartphone',
          'Domain "university-authenticator.net" is an external phishing lure',
          'Scanning fake MFA QR codes enrolls attacker-controlled authenticator tokens',
          'Universities never push MFA enrollment via unauthenticated PNG images'
        ]
      },
      {
        id: 'c3_e2',
        from: 'alerts@chase-mobile-sec.com',
        subject: 'SMS ALERT: Debit Card Locked due to Suspicious ATM Withdrawal',
        body: `CHASE FRAUD ALERT: We restricted your debit card ending in 4102 after a $450 ATM withdrawal attempt in Miami, FL.\n\nIf this was NOT you, immediately unlock your card here:\nhttps://chase-mobile-sec.com/unlock?auth=91823\n\nCall 1-800-CHASE for assistance.`,
        answer: 'phishing',
        attackType: 'Smishing / Banking Credential Harvester',
        headers: {
          spf: 'FAIL',
          dkim: 'NONE',
          dmarc: 'FAIL',
          originIp: '45.144.225.10',
          returnPath: 'sms-gw@chase-mobile-sec.com'
        },
        links: [
          { text: 'https://chase-mobile-sec.com/unlock', destination: 'https://chase-mobile-sec.com/card-pin-steal', isSuspicious: true }
        ],
        attachment: null,
        flags: [
          'Domain "chase-mobile-sec.com" does not belong to Chase (chase.com)',
          'Fabricated ATM withdrawal creates intense fear of monetary loss',
          'Link destination asks for card number, PIN, and online banking password',
          'Real banks never text links demanding complete card unlock credentials'
        ]
      },
      {
        id: 'c3_e3',
        from: 'registrar@tech-university.edu',
        subject: 'Fall Semester Grade Submissions — Deadline Dec 15',
        body: `Dear Faculty,\n\nPlease remember that all undergraduate final grades must be submitted to the Registrar Portal by 5:00 PM on Friday, December 15.\n\nIf you have grading discrepancies, please contact the department chair.\n\nRegistrar Office\nTech University`,
        answer: 'safe',
        attackType: 'Legitimate Academic Announcement',
        headers: {
          spf: 'PASS (tech-university.edu)',
          dkim: 'PASS',
          dmarc: 'PASS',
          originIp: '131.215.12.8 (Campus Mail Server)',
          returnPath: 'registrar@tech-university.edu'
        },
        links: [],
        attachment: null,
        flags: [
          'Official ".edu" campus domain verified with full SPF/DKIM pass',
          'Standard seasonal academic reminder with reasonable deadline',
          'Zero requests for passwords, MFA tokens, or credit cards',
          'Authentic educational notice'
        ]
      },
      {
        id: 'c3_e4',
        from: 'security-notify@microsoft-mfa-verify.com',
        subject: 'URGENT: Approve 47 pending sign-in requests',
        body: `Multiple sign-in attempts detected for your corporate account from IP 192.0.2.1 (Tor Exit Node).\n\nTo reject these attempts and reset your token, scan the QR code below or click Approve Cancel:\n\n[ EMERGENCY_MFA_RESET_QR.PNG ]\n\n— Microsoft Identity Protection`,
        answer: 'phishing',
        attackType: 'MFA Fatigue / Push Bombing Phishing',
        headers: {
          spf: 'FAIL',
          dkim: 'NONE',
          dmarc: 'FAIL',
          originIp: '194.26.29.99',
          returnPath: 'bomber@microsoft-mfa-verify.com'
        },
        links: [],
        attachment: {
          name: 'EMERGENCY_MFA_RESET_QR.PNG',
          type: 'Image (PNG QR Code)',
          sandboxScan: 'MALICIOUS: Redirects to OAuth device login hijack endpoint'
        },
        flags: [
          'MFA Fatigue attack: saturating victim with alerts to induce panic-approval',
          'Fake Microsoft domain: microsoft-mfa-verify.com',
          'QR code disguised as "emergency reset" captures current session tokens',
          'Microsoft never delivers MFA resets via embedded PNG QR codes'
        ]
      },
      {
        id: 'c3_e5',
        from: 'noreply@github.com',
        subject: '[GitHub] Personal Access Token Expiration Notice',
        body: `Hi Tyler,\n\nYour personal access token 'ccdu-dev-token' will expire in 7 days.\n\nYou can renew or regenerate this token in your GitHub account developer settings:\nhttps://github.com/settings/tokens\n\n— GitHub`,
        answer: 'safe',
        attackType: 'Legitimate Developer Notification',
        headers: {
          spf: 'PASS (github.com)',
          dkim: 'PASS',
          dmarc: 'PASS',
          originIp: '192.30.252.202',
          returnPath: 'noreply@github.com'
        },
        links: [
          { text: 'https://github.com/settings/tokens', destination: 'https://github.com/settings/tokens', isSuspicious: false }
        ],
        attachment: null,
        flags: [
          'Verified official github.com sender and link destination',
          'Standard 7-day advance maintenance notice',
          'Does not ask for current credentials or secrets in email',
          'Directs user to navigate to their existing settings'
        ]
      }
    ]
  },
  {
    id: 4,
    title: 'SUPPLY CHAIN & INVOICE HIJACK',
    sub: 'Compromised Vendors — IBAN Swaps & Rogue OAuth Apps',
    icon: '⛓️',
    location: 'SECTOR 5 — CITY MEMORIAL HOSPITAL',
    threat: 'CRITICAL',
    sectorBg: 'hospital',
    intro: `ECHO: "Emergency priority! PHANTOM has breached our medical supply vendor. This is a Supply Chain Attack — the vendor's actual account is compromised.\n\n"The email is coming from a REAL vendor address, but PHANTOM edited the invoice PDF to swap the bank wire IBAN to an offshore shell account. Once funds are wired, the hospital\'s emergency pharmaceutical supplies won\'t ship.\n\n"You must check the banking details against previous records, inspect the digital signatures on invoices, and watch out for rogue cloud OAuth consent grants asking for mailbox access."`,
    missionBrief: 'Protect City Memorial Hospital from supply chain fraud and rogue cloud integration lures.',
    emails: [
      {
        id: 'c4_e1',
        from: 'accounting@medisupply-global.com',
        subject: 'UPDATE: New Banking Details for Invoice #MS-90422 ($84,000)',
        body: `Dear Hospital Procurement Team,\n\nPlease note our treasury department recently switched banking partners due to an ongoing financial audit.\n\nFor all pending invoices, including #MS-90422 (Surgical Ventilator Filters), please remit payment to our new overseas account:\n\nBank: Sovereign Alpine Bank\nIBAN: CH93 0000 0000 8492 1102 9\nBeneficiary: MediSupply Holdings Ltd (Cyprus)\n\nAttached is the revised invoice PDF.\n— MediSupply Global Billing`,
        answer: 'phishing',
        attackType: 'Vendor Compromise / IBAN Wire Swap',
        headers: {
          spf: 'PASS (Compromised Vendor Mailbox)',
          dkim: 'PASS',
          dmarc: 'PASS',
          originIp: '185.14.30.12 (Attacker logging in from foreign IP)',
          returnPath: 'accounting@medisupply-global.com'
        },
        links: [],
        attachment: {
          name: 'Invoice_MS-90422_Revised.pdf',
          type: 'PDF Document',
          sandboxScan: 'SUSPICIOUS: PDF metadata shows author changed 10 minutes ago via non-vendor system'
        },
        flags: [
          'Classic IBAN Swap: sudden change of bank wire instructions on an existing vendor relationship',
          'Account is in a different foreign jurisdiction (Cyprus / Switzerland) unrelated to vendor headquarters',
          '"Ongoing financial audit" is a standard social engineering pretext',
          'Protocol requirement: NEVER change vendor bank details without secondary out-of-band phone verification'
        ]
      },
      {
        id: 'c4_e2',
        from: 'security@cloud-oauth-verify.com',
        subject: 'Action Required: Grant Authorization to "Medical Records Sync Tool"',
        body: `A new application 'Hospital EMR Sync Utility' has requested permission to access your Microsoft 365 cloud environment.\n\nPermissions Requested:\n• Read all user emails\n• Send email on your behalf\n• Access files anytime\n\nGrant Permissions: cloud-oauth-verify.com/oauth/consent\n\n— Healthcare Cloud Security`,
        answer: 'phishing',
        attackType: 'Illicit OAuth Consent Grant (Cloud Phishing)',
        headers: {
          spf: 'FAIL',
          dkim: 'NONE',
          dmarc: 'FAIL',
          originIp: '94.130.180.22',
          returnPath: 'oauth@cloud-oauth-verify.com'
        },
        links: [
          { text: 'Grant Permissions', destination: 'https://cloud-oauth-verify.com/oauth/consent?app=evil_stealer', isSuspicious: true }
        ],
        attachment: null,
        flags: [
          'Illicit OAuth Grant: attacker does not need your password if you grant permissions to their rogue app',
          'Requested permissions are excessive: "Read all user emails", "Send on your behalf"',
          'Domain cloud-oauth-verify.com is an attacker-controlled endpoint, not Microsoft/Google',
          'Bypasses 2FA because the app receives an API refresh token directly'
        ]
      },
      {
        id: 'c4_e3',
        from: 'dr.lin@city-memorial.hospital.org',
        subject: 'Updated ICU On-Call Roster for Next Week',
        body: `Hi Team,\n\nPlease find the finalized ICU pediatric coverage schedule for next week attached. Let me know by Thursday if anyone needs shift swaps.\n\nThanks everyone for your hard work,\nDr. Cheryl Lin\nChief Medical Informatics Officer`,
        answer: 'safe',
        attackType: 'Legitimate Hospital Internal Roster',
        headers: {
          spf: 'PASS (city-memorial.hospital.org)',
          dkim: 'PASS',
          dmarc: 'PASS',
          originIp: '10.200.4.15 (Hospital Internal LAN)',
          returnPath: 'dr.lin@city-memorial.hospital.org'
        },
        links: [],
        attachment: {
          name: 'ICU_Schedule_Nov.pdf',
          type: 'Clean Document (PDF)',
          sandboxScan: 'CLEAN: Verified authentic PDF structure'
        },
        flags: [
          'Official verified hospital domain and internal IP origin',
          'Standard routine shift schedule sent to medical staff',
          'Clean attachment with zero malicious scripts or external links',
          'Authentic internal communications'
        ]
      },
      {
        id: 'c4_e4',
        from: 'maintainers@npm-security-alert.org',
        subject: 'SECURITY ALERT: Vulnerability in express-session-auth. Install Patch Now',
        body: `CRITICAL CVE-2041-9921 found in your application dependency tree.\n\nTo patch immediately, update your package.json to the hotfixed version:\n\nnpm install express-session-auth@9.9.1-patch\n\nOr download the prebuilt binary tarball: npm-security-alert.org/tarball.tgz\n\n— NPM Security Team`,
        answer: 'phishing',
        attackType: 'Poisoned Software Supply Chain Package',
        headers: {
          spf: 'FAIL',
          dkim: 'NONE',
          dmarc: 'FAIL',
          originIp: '194.87.144.12',
          returnPath: 'dropper@npm-security-alert.org'
        },
        links: [
          { text: 'npm-security-alert.org/tarball.tgz', destination: 'https://npm-security-alert.org/malicious-dropper.tgz', isSuspicious: true }
        ],
        attachment: null,
        flags: [
          'Official NPM registry alerts come from npmjs.com or github.com, not npm-security-alert.org',
          'Instructs developers to install an unverified third-party patch containing a backdoored postinstall script',
          'Fabricated CVE designed to panic engineers into pushing untested code',
          'Poisoned dependency supply chain attack'
        ]
      },
      {
        id: 'c4_e5',
        from: 'procurement@city-memorial.hospital.org',
        subject: 'PO #88412 Approved — Standard Medical Oxygen Shipment',
        body: `Hello Vendor,\n\nPurchase Order #88412 for our monthly clinical oxygen cylinder replenishment has been formally approved by accounting.\n\nDelivery scheduled for Tuesday dock 4 as usual.\n\nRegards,\nHospital Procurement`,
        answer: 'safe',
        attackType: 'Legitimate Purchase Order Confirmation',
        headers: {
          spf: 'PASS',
          dkim: 'PASS',
          dmarc: 'PASS',
          originIp: '10.200.1.20',
          returnPath: 'procurement@city-memorial.hospital.org'
        },
        links: [],
        attachment: null,
        flags: [
          'Authentic internal hospital procurement notification',
          'Matches existing regular scheduled vendor delivery routine',
          'Zero requests for altered bank accounts or expedited gift cards',
          'Verified cryptographic signatures'
        ]
      }
    ]
  },
  {
    id: 5,
    title: 'THE FINAL BAIT: GHOST PROTOCOL',
    sub: 'PHANTOM\'s Endgame — AiTM & Synthetic Impersonation',
    icon: '👑',
    location: 'CYBER CITY — COMMAND CITADEL — BREACH IMMINENT',
    threat: 'CRITICAL',
    sectorBg: 'forensics_lab',
    intro: `ECHO: "Rook... emergency lockdown! PHANTOM has launched GHOST PROTOCOL. This is the apex of modern cyber warfare.\n\n"They aren't just spoofing domains anymore. They are deploying Adversary-in-the-Middle (AiTM) reverse proxies that can clone legitimate sessions, stealing session authentication cookies even through hardware 2FA.\n\n"And worse: PHANTOM has synthesized AI voice models and is now impersonating ME — your own partner ECHO.\n\n"If you receive an email claiming to be from me — inspect the cryptographic domain! My true secure channel is ONLY 'ccdu.cybercity.gov'. Trust evidence over emotion. This city\'s entire power grid rests on your final verdict!"`,
    missionBrief: 'Defeat PHANTOM\'s Ghost Protocol campaign and save Cyber City from blackout.',
    emails: [
      {
        id: 'c5_e1',
        from: 'login-verify@microsoft.com (Proxied via: evil-proxy-aitm.net)',
        subject: 'Security Alert: Verify Identity via SSO Portal',
        body: `We detected a sign-in attempt from an unrecognized workstation.\n\nSign in to review recent activity:\nhttps://login.microsoftonline.com.evil-proxy-aitm.net/login\n\n— Microsoft Identity Operations`,
        answer: 'phishing',
        attackType: 'AiTM (Adversary-in-the-Middle) Reverse Proxy',
        headers: {
          spf: 'FAIL (Proxy IP mismatch)',
          dkim: 'FAIL',
          dmarc: 'FAIL',
          originIp: '185.220.101.44 (Evilginx Reverse Proxy)',
          returnPath: 'stealer@evil-proxy-aitm.net'
        },
        links: [
          { text: 'https://login.microsoftonline.com.evil-proxy-aitm.net/login', destination: 'https://login.microsoftonline.com.evil-proxy-aitm.net/login', isSuspicious: true }
        ],
        attachment: null,
        flags: [
          'AiTM Reverse Proxy: the domain ends in ".evil-proxy-aitm.net", not "microsoft.com"',
          'The real Microsoft login page is proxied through the attacker server to harvest session cookies',
          'Bypasses conventional 2FA by intercepting the session token post-authentication',
          'Always inspect the domain right before the first single slash'
        ]
      },
      {
        id: 'c5_e2',
        from: 'director.kovacs@cybercity-defense.gov',
        subject: 'URGENT AUDIO: Immediate Wire Authorization Needed',
        body: `Tyler,\n\nI am currently in an emergency closed-door hearing with the Mayor. Listen to my attached voice memo immediately — we need you to sign off on the emergency grid defense budget allocation.\n\n[ Attached: VoiceMemo_Director_Kovacs.mp3 ]\n\nDo not call me back, I cannot step out.\n— Kovacs`,
        answer: 'phishing',
        attackType: 'AI Synthetic Voice Clone / Vishing Lure',
        headers: {
          spf: 'FAIL (Spoofed From address)',
          dkim: 'NONE',
          dmarc: 'FAIL',
          originIp: '91.240.118.88',
          returnPath: 'synthetic@shoal-ghost-proxy.biz'
        },
        links: [],
        attachment: {
          name: 'VoiceMemo_Director_Kovacs.mp3',
          type: 'Audio File (MP3)',
          sandboxScan: 'SUSPICIOUS: Acoustic analysis indicates 99.4% probability of AI deepfake voice synthesis'
        },
        flags: [
          'AI Deepfake Voice Scam: attackers synthesize supervisor voice samples from public speeches',
          'Header check reveals SPF and DKIM fail — Director Kovacs did not send this',
          '"Do not call me back" is engineered to prevent the victim from speaking directly to the real Director',
          'Emergency financial requests via email violate CCDU protocol'
        ]
      },
      {
        id: 'c5_e3',
        from: 'admin@cybercity-defense.gov',
        subject: 'CCDU Defense Grid: Certificate Authority Key Rotation Complete',
        body: `All Agents,\n\nThe scheduled 90-day SHA-384 root certificate rotation for the municipal power defense grid completed at 02:00 UTC.\n\nAll endpoints updated automatically via internal group policy. No agent action is required.\n\n— CCDU System Administration`,
        answer: 'safe',
        attackType: 'Authentic Infrastructure Maintenance Notice',
        headers: {
          spf: 'PASS (cybercity-defense.gov)',
          dkim: 'PASS',
          dmarc: 'PASS',
          originIp: '10.241.0.2',
          returnPath: 'admin@cybercity-defense.gov'
        },
        links: [],
        attachment: null,
        flags: [
          'Full cryptographic pass from official CCDU government domain',
          'Explicitly clarifies: "No agent action is required"',
          'Zero links, zero downloads, zero requests for credentials',
          'Routine automated sysadmin broadcast'
        ]
      },
      {
        id: 'c5_e4',
        from: 'echo-emergency@ccdu-cybercity.net',
        subject: '⚠ ECHO: Emergency — Restore Comms Link NOW',
        body: `ROOK — this is ECHO! My primary telemetry core has been disconnected by PHANTOM\'s jamming pod!\n\nI am losing contact with the command server. You must click this emergency link IMMEDIATELY to inject the failover cryptographic key, or our connection is severed forever!\n\nRestore ECHO Connection: restore-echo-link.net/reconnect\n\nHurry! There are only 30 seconds left!`,
        answer: 'phishing',
        attackType: 'Ghost Protocol: Synthetic AI Partner Impersonation',
        headers: {
          spf: 'FAIL',
          dkim: 'NONE',
          dmarc: 'FAIL',
          originIp: '194.26.29.200 (The Shoal Main Server)',
          returnPath: 'shoal-master@ccdu-cybercity.net'
        },
        links: [
          { text: 'restore-echo-link.net/reconnect', destination: 'https://restore-echo-link.net/payload-deploy', isSuspicious: true }
        ],
        attachment: null,
        flags: [
          'PHANTOM\'s ultimate deception: impersonating your trusted companion ECHO',
          'ECHO\'s real domain is ccdu.cybercity.gov, NOT "ccdu-cybercity.net"',
          '"30 seconds left", "severed forever" — extreme manufactured panic designed to trigger reflex clicking',
          'ECHO warned you: they would never message you through an unverified third-party domain'
        ]
      },
      {
        id: 'c5_e5',
        from: 'cyber-telemetry@ccdu.cybercity.gov',
        subject: 'PHANTOM Botnet Node 04 Neutralized — Final Confirmation',
        body: `Agent Tyler,\n\nTelemetry confirms the upstream C2 cluster in Sector 6 has ceased packet transmission. All city-wide authentication beacons report normal parameters.\n\nProceed to CCDU Command Hub for final debrief with Director Kovacs.\n\n— ECHO Core & CCDU Operations`,
        answer: 'safe',
        attackType: 'Legitimate Victory Debrief Notice',
        headers: {
          spf: 'PASS (ccdu.cybercity.gov)',
          dkim: 'PASS',
          dmarc: 'PASS',
          originIp: '10.241.0.100',
          returnPath: 'cyber-telemetry@ccdu.cybercity.gov'
        },
        links: [],
        attachment: null,
        flags: [
          'Official verified ccdu.cybercity.gov cryptographic credentials',
          'Accurately reflects the tactical state of the network',
          'No panic, zero requests for credentials or payments',
          'Official debrief communication'
        ]
      }
    ]
  }
]
