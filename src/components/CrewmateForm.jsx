import { crewmateColors } from '../lib/crewmateColors'
import './CrewmateForm.css'

function CrewmateForm({ name, speed, color, onNameChange, onSpeedChange, onColorChange }) {
  return (
    <div className="crewmate-form">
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
          placeholder="Enter speed in mph"
          value={speed}
          onChange={(event) => onSpeedChange(event.target.value)}
        />
      </div>

      <div className="form-box">
        <h2>Color:</h2>
        {crewmateColors.map((option) => (
          <label key={option.name}>
            <input
              type="radio"
              name="color"
              value={option.name}
              checked={color === option.name}
              onChange={(event) => onColorChange(event.target.value)}
            />
            {option.name}
          </label>
        ))}
      </div>
    </div>
  )
}

export default CrewmateForm
