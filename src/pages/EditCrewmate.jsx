import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { supabase } from '../lib/supabaseClient'
import CrewmateForm from '../components/CrewmateForm'
import './EditCrewmate.css'

function EditCrewmate() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [savedCrewmate, setSavedCrewmate] = useState(null)
  const [name, setName] = useState('')
  const [speed, setSpeed] = useState('')
  const [color, setColor] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadCrewmate() {
      const { data, error } = await supabase
        .from('crewmates')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        console.error('Error loading crewmate:', error)
      } else {
        setSavedCrewmate(data)
        setName(data.name)
        setSpeed(data.speed)
        setColor(data.color)
      }

      setLoading(false)
    }

    loadCrewmate()
  }, [id])

  async function handleUpdate() {
    if (!name || !speed || !color) {
      return
    }

    const { data, error } = await supabase
      .from('crewmates')
      .update({ name, speed, color })
      .eq('id', id)
      .select()
      .single()

    if (error) {
      console.error('Error updating crewmate:', error)
      return
    }

    setSavedCrewmate(data)
  }

  async function handleDelete() {
    const { error } = await supabase.from('crewmates').delete().eq('id', id)

    if (error) {
      console.error('Error deleting crewmate:', error)
      return
    }

    navigate('/')
  }

  if (loading) {
    return null
  }

  if (!savedCrewmate) {
    return (
      <div className="edit-page">
        <h1>Crewmate not found</h1>
      </div>
    )
  }

  return (
    <div className="edit-page">
      <h1>Update Your Crewmate :)</h1>

      <p className="current-info">
        Current Crewmate Info: Name: {savedCrewmate.name}, Speed: {savedCrewmate.speed}, Color:{' '}
        {savedCrewmate.color}
      </p>

      <CrewmateForm
        name={name}
        speed={speed}
        color={color}
        onNameChange={setName}
        onSpeedChange={setSpeed}
        onColorChange={setColor}
      />

      <div className="edit-actions">
        <button className="update-button" onClick={handleUpdate}>
          Update Crewmate
        </button>
        <button className="delete-button" onClick={handleDelete}>
          Delete Crewmate
        </button>
      </div>
    </div>
  )
}

export default EditCrewmate
