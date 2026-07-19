import { crewmateCategories, getCrewmateCategory } from '../lib/crewmateCategories'
import './CrewmateForm.css'

function CrewmateForm({
  category,
  name,
  speed,
  color,
  onCategoryChange,
  onNameChange,
  onSpeedChange,
  onColorChange,
}) {
  const selectedCategory = getCrewmateCategory(category)

  return (
    <div className="crewmate-form">
      <div className="form-box">
        <h2>Category:</h2>
        {crewmateCategories.map((option) => (
          <label key={option.name} title={option.description}>
            <input
              type="radio"
              name="category"
              value={option.name}
              checked={category === option.name}
              onChange={(event) => onCategoryChange(event.target.value)}
            />
            {option.name}
          </label>
        ))}
        {selectedCategory && <p className="category-hint">{selectedCategory.description}</p>}
      </div>

      <div className="form-box">
        <h2>Name:</h2>
        <input
          type="text"
          placeholder="Enter crewmate's name"
          value={name}
          onChange={(event) => onNameChange(event.target.value)}
        />
      </div>

      <div className="form-box">
        <h2>Speed (mph):</h2>
        <input
          type="number"
          placeholder={
            selectedCategory
              ? `${selectedCategory.speedMin}-${selectedCategory.speedMax} mph`
              : 'Enter speed in mph'
          }
          min={selectedCategory?.speedMin}
          max={selectedCategory?.speedMax}
          value={speed}
          onChange={(event) => onSpeedChange(event.target.value)}
        />
        {selectedCategory && (
          <p className="category-hint">
            {selectedCategory.name}s range from {selectedCategory.speedMin} to{' '}
            {selectedCategory.speedMax} mph.
          </p>
        )}
      </div>

      <div className="form-box">
        <h2>Color:</h2>
        {(selectedCategory?.colors ?? []).map((colorName) => (
          <label key={colorName}>
            <input
              type="radio"
              name="color"
              value={colorName}
              checked={color === colorName}
              onChange={(event) => onColorChange(event.target.value)}
            />
            {colorName}
          </label>
        ))}
      </div>
    </div>
  )
}

export default CrewmateForm
