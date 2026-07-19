import { useState } from 'react'
import { useNavigate } from 'react-router'
import { supabase } from '../lib/supabaseClient'
import { crewmateCategories, getCrewmateCategory } from '../lib/crewmateCategories'
import CrewmateForm from '../components/CrewmateForm'
import './CreateCrewmate.css'

function CreateCrewmate() {
  const [category, setCategory] = useState(crewmateCategories[0].name)
  const [name, setName] = useState('')
  const [speed, setSpeed] = useState('')
  const [color, setColor] = useState('')
  const navigate = useNavigate()

  function handleCategoryChange(newCategory) {
    setCategory(newCategory)

    const allowedColors = getCrewmateCategory(newCategory).colors
    if (!allowedColors.includes(color)) {
      setColor('')
    }
  }

  async function handleCreate() {
    if (!category || !name || !speed || !color) {
      return
    }

    const { error } = await supabase.from('crewmates').insert({
      category,
      name,
      speed,
      color,
    })

    if (error) {
      console.error('Error creating crewmate:', error)
      return
    }

    navigate('/')
  }

  return (
    <div className="create-page">
      <h1>Create a New Crewmate</h1>

      <CrewmateForm
        category={category}
        name={name}
        speed={speed}
        color={color}
        onCategoryChange={handleCategoryChange}
        onNameChange={setName}
        onSpeedChange={setSpeed}
        onColorChange={setColor}
      />

      <button className="create-button" onClick={handleCreate}>
        Create Crewmate
      </button>
    </div>
  )
}

export default CreateCrewmate
