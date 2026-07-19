export const crewmateCategories = [
  {
    name: 'Engineer',
    description: 'Steady fixers who keep the ship running.',
    colors: ['Yellow', 'Orange'],
    speedMin: 1,
    speedMax: 4,
  },
  {
    name: 'Scout',
    description: 'Fast, agile crewmates built for exploration.',
    colors: ['Blue', 'Pink', 'Purple'],
    speedMin: 5,
    speedMax: 8,
  },
  {
    name: 'Guardian',
    description: 'Tough crewmates who protect the crew.',
    colors: ['Red', 'Green'],
    speedMin: 3,
    speedMax: 6,
  },
]

export function getCrewmateCategory(name) {
  return crewmateCategories.find((category) => category.name === name)
}
