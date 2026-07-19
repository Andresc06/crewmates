export const crewmateColors = [
  { name: 'Red', hex: '#c51111' },
  { name: 'Green', hex: '#11802d' },
  { name: 'Blue', hex: '#132ed1' },
  { name: 'Purple', hex: '#6b2fbb' },
  { name: 'Yellow', hex: '#f5f557' },
  { name: 'Orange', hex: '#ee7410' },
  { name: 'Pink', hex: '#ee54bb' },
  {
    name: 'Rainbow',
    hex: 'linear-gradient(90deg, #c51111, #ee7410, #f5f557, #11802d, #132ed1, #6b2fbb, #ee54bb)',
  },
]

export function getCrewmateColor(name) {
  return crewmateColors.find((color) => color.name === name)
}
