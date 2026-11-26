// CYBEROFFICE: Leaderboard Data & Persistent Storage Engine
// Manages simulated agency leaderboard and player's local high scores

const STORAGE_KEY = 'cyberoffice_leaderboard_v1'
const PLAYER_NAME_KEY = 'cyberoffice_player_name_v1'

export const DEFAULT_LEADERBOARD = [
  {
    id: 'lb_1',
    rank: 1,
    name: 'Agent CipherZero',
    tier: 'S-TIER',
    score: 1850,
    accuracy: 98,
    streak: 18,
    badges: 4,
    date: '2041-11-09',
    badgeIcon: '👑',
    role: 'Apex Investigator'
  },
  {
    id: 'lb_2',
    rank: 2,
    name: 'Kovacs_Prime',
    tier: 'S-TIER',
    score: 1720,
    accuracy: 95,
    streak: 15,
    badges: 4,
    date: '2041-11-08',
    badgeIcon: '⭐',
    role: 'CCDU Chief'
  },
  {
    id: 'lb_3',
    rank: 3,
    name: 'GhostProtocol',
    tier: 'A-TIER',
    score: 1540,
    accuracy: 92,
    streak: 12,
    badges: 3,
    date: '2041-11-07',
    badgeIcon: '🥇',
    role: 'Threat Hunter'
  },
  {
    id: 'lb_4',
    rank: 4,
    name: 'ZeroDay_Sam',
    tier: 'A-TIER',
    score: 1390,
    accuracy: 89,
    streak: 10,
    badges: 3,
    date: '2041-11-06',
    badgeIcon: '🥈',
    role: 'Forensic Analyst'
  },
  {
    id: 'lb_5',
    rank: 5,
    name: 'ByteValkyrie',
    tier: 'B-TIER',
    score: 1210,
    accuracy: 85,
    streak: 8,
    badges: 2,
    date: '2041-11-05',
    badgeIcon: '🥉',
    role: 'Security Engineer'
  },
  {
    id: 'lb_6',
    rank: 6,
    name: 'Maya_Lin',
    tier: 'B-TIER',
    score: 1050,
    accuracy: 80,
    streak: 6,
    badges: 2,
    date: '2041-11-04',
    badgeIcon: '🛡️',
    role: 'Field Detective'
  }
]

export function getStoredPlayerName() {
  try {
    return localStorage.getItem(PLAYER_NAME_KEY) || 'Agent Tyler'
  } catch (e) {
    return 'Agent Tyler'
  }
}

export function setStoredPlayerName(name) {
  try {
    localStorage.setItem(PLAYER_NAME_KEY, name || 'Agent Tyler')
  } catch (e) {}
}

export function getLeaderboard() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_LEADERBOARD
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_LEADERBOARD
  } catch (e) {
    return DEFAULT_LEADERBOARD
  }
}

export function savePlayerScore({ name = 'Agent Tyler', xp = 0, accuracy = 100, streak = 0, badges = 0 }) {
  try {
    const currentList = getLeaderboard()
    let tier = 'C-TIER'
    if (xp >= 1500 && accuracy >= 90) tier = 'S-TIER'
    else if (xp >= 1000 && accuracy >= 80) tier = 'A-TIER'
    else if (xp >= 500) tier = 'B-TIER'

    const newEntry = {
      id: 'player_' + Date.now(),
      name,
      tier,
      score: xp,
      accuracy,
      streak,
      badges: typeof badges === 'number' ? badges : badges.length,
      date: new Date().toISOString().split('T')[0],
      badgeIcon: tier === 'S-TIER' ? '👑' : tier === 'A-TIER' ? '🥇' : '🛡️',
      role: 'CCDU Detective (You)',
      isPlayer: true
    }

    const updated = [...currentList, newEntry]
      .sort((a, b) => b.score - a.score || b.accuracy - a.accuracy)
      .map((entry, idx) => ({ ...entry, rank: idx + 1 }))
      .slice(0, 15) // Keep top 15

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    return updated
  } catch (e) {
    return DEFAULT_LEADERBOARD
  }
}

export function resetLeaderboard() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_LEADERBOARD))
    return DEFAULT_LEADERBOARD
  } catch (e) {
    return DEFAULT_LEADERBOARD
  }
}
