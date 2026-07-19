import { useState } from 'react'
import { useNavigate } from 'react-router'
import { supabase } from '../lib/supabaseClient'
import CrewmateForm from '../components/CrewmateForm'
import './CreateCrewmate.css'

function CreateCrewmate() {
  const [name, setName] = useState('')
  const [speed, setSpeed] = useState('')
  const [color, setColor] = useState('')
  const navigate = useNavigate()

  async function handleCreate() {
    if (!name || !speed || !color) {
      return
    }

    const { error } = await supabase.from('crewmates').insert({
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
        name={name}
        speed={speed}
        color={color}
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
