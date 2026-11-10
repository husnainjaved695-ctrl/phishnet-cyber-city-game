// Cinematic story panels for the opening visual novel sequence
// Featuring Director Kovacs, PHANTOM, and ECHO

export const STORY_PANELS = [
  {
    speaker: 'director',
    speakerName: 'DIRECTOR KOVACS',
    speakerRole: 'CCDU Chief of Operations',
    expression: 'serious',
    leftChar: 'director',
    rightChar: null,
    eyebrow: '⚠ EMERGENCY BRIEFING — 03:14 UTC',
    text: `CCTV LOG: Mega-Corp CFO opened an email. Subject line: "Invoice Due". One click. Within 4 seconds, $4.2 million was wired to ghost accounts in three countries. The city's East Grid flickered. Six hospitals lost power for 11 minutes.\n\nThis is how The Shoal operates. Not with guns. With deceptive words.`,
    sound: 'incomingTransmission'
  },
  {
    speaker: 'phantom',
    speakerName: 'PHANTOM',
    speakerRole: 'Architect of The Shoal',
    expression: 'smug',
    leftChar: null,
    rightChar: 'phantom',
    eyebrow: '🎭 THE SHOAL — THREAT-APEX BROADCAST',
    text: `CCDU Intel designates them THREAT-APEX. A decentralized syndicate of social engineers led by one operator: codenamed PHANTOM.\n\nPHANTOM runs a platform called DEEP HOOK — an automated social engineering factory that generates 10,000 deception lures per hour. Brand impersonation, QR traps, supply chain fraud. Custom. Believable. Lethal.\n\nCurrent active campaigns: 37 cities. Including ours.`,
    sound: 'villainReveal'
  },
  {
    speaker: 'director',
    speakerName: 'DIRECTOR KOVACS',
    speakerRole: 'CCDU Chief of Operations',
    expression: 'speaking',
    leftChar: 'director',
    rightChar: 'agent',
    eyebrow: '📡 DIRECTOR KOVACS — DIRECT ORDERS',
    text: `"Listen up, Agent Tyler. Automated AI filters are failing across the municipal grid because attackers rotate techniques faster than heuristic models adapt. We need human forensic deduction in the loop.\n\n"You examine the intercepts. You call it — SAFE or PHISHING. Every correct verdict reinforces our city-wide defense perimeter. One slip lets them into civilian infrastructure.\n\n"No pressure. The whole city is relying on your eye."`,
    sound: 'briefing'
  },
  {
    speaker: 'echo',
    speakerName: 'ECHO',
    speakerRole: 'CCDU AI Field Partner',
    expression: 'proud',
    leftChar: 'agent',
    rightChar: 'echo',
    eyebrow: '🔵 ECHO // TELEMETRY LINK ESTABLISHED',
    text: `"Hello, Agent! I'm ECHO. I've processed 12.4 million phishing attempts across 61 countries. I analyze cryptographic headers and domain certificates in milliseconds — but regulation requires human sign-off before quarantining.\n\n"Every attack vector has tells: spoofed SPF headers, lookalike domains, weaponized macros, and malicious QR codes. I'll highlight what I detect. You make the final call.\n\n"Rule number one: Trust verified evidence, never panic. Ready when you are!"`,
    sound: 'echoOnline'
  },
  {
    speaker: 'echo',
    speakerName: 'ECHO',
    speakerRole: 'CCDU AI Field Partner',
    expression: 'alert',
    leftChar: 'agent',
    rightChar: 'echo',
    eyebrow: '🌍 THREAT RADAR — IMMINENT STRIKE',
    text: `PHANTOM just initiated DEEP HOOK campaign waves against six key sectors in Cyber City: Civilian Inboxes, Tech University, Corporate Towers, City Memorial Hospital, and the Dark Web Corridor.\n\nYour mission starts NOW, Agent Tyler. Deploy to Sector 1 and neutralize their lures before civilians click. Let's show The Shoal this city will not fall!`,
    sound: 'alarmPulse'
  }
]
