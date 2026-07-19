function toBreakdown(counts, total) {
  return Object.entries(counts)
    .map(([name, count]) => ({ name, count, percent: Math.round((count / total) * 100) }))
    .sort((a, b) => b.count - a.count)
}

export function getCrewStats(crewmates) {
  const total = crewmates.length

  if (total === 0) {
    return null
  }

  const categoryCounts = {}
  const colorCounts = {}

  crewmates.forEach((crewmate) => {
    categoryCounts[crewmate.category] = (categoryCounts[crewmate.category] || 0) + 1
    colorCounts[crewmate.color] = (colorCounts[crewmate.color] || 0) + 1
  })

  return {
    total,
    categoryBreakdown: toBreakdown(categoryCounts, total),
    colorBreakdown: toBreakdown(colorCounts, total),
  }
}
