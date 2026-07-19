const TIERS = [
  { key: 'rookie', threshold: 0, label: 'Rookie Crew', emoji: '🔧' },
  { key: 'capable', threshold: 25, label: 'Capable Crew', emoji: '🛠️' },
  { key: 'elite', threshold: 50, label: 'Elite Crew', emoji: '⭐' },
  { key: 'legendary', threshold: 75, label: 'Legendary Crew', emoji: '🏆' },
]

export function getCrewSuccess(crewmates) {
  if (crewmates.length === 0) {
    return null
  }

  const averageSpeed =
    crewmates.reduce((total, crewmate) => total + Number(crewmate.speed), 0) / crewmates.length
  const uniqueColors = new Set(crewmates.map((crewmate) => crewmate.color)).size

  const score = averageSpeed * 6 + uniqueColors * 8 + Math.min(crewmates.length, 10) * 2

  const tier = TIERS.slice()
    .reverse()
    .find((candidate) => score >= candidate.threshold)

  return {
    score: Math.round(score),
    averageSpeed: Math.round(averageSpeed * 10) / 10,
    uniqueColors,
    crewSize: crewmates.length,
    tier: tier.key,
    label: tier.label,
    emoji: tier.emoji,
  }
}
