export const crewmateColors = [
  { name: 'Red', hex: '#c51111' },
  { name: 'Green', hex: '#11802d' },
  { name: 'Blue', hex: '#132ed1' },
  { name: 'Purple', hex: '#6b2fbb' },
  { name: 'Yellow', hex: '#f5f557' },
  { name: 'Orange', hex: '#ee7410' },
  { name: 'Pink', hex: '#ee54bb' }
]

export function getCrewmateColor(name) {
  return crewmateColors.find((color) => color.name === name)
}
