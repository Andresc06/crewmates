import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { supabase } from '../lib/supabaseClient'
import { getCrewmateCategory } from '../lib/crewmateCategories'
import './CrewmateDetail.css'

function getSpeedComment(speed) {
  if (speed < 3) {
    return "You may want to find a Crewmate with more speed, this one is kind of slow 😬"
  }

  if (speed < 6) {
    return 'This Crewmate moves at a pretty average pace.'
  }

  return 'This Crewmate is fast on their feet!'
}

function CrewmateDetail() {
  const { id } = useParams()
  const [crewmate, setCrewmate] = useState(null)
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
        setCrewmate(data)
      }

      setLoading(false)
    }

    loadCrewmate()
  }, [id])

  if (loading) {
    return null
  }

  if (!crewmate) {
    return (
      <div className="detail-page">
        <h1>Crewmate not found</h1>
        <Link to="/" className="button-link">
          Back to Gallery
        </Link>
      </div>
    )
  }

  const category = getCrewmateCategory(crewmate.category)

  return (
    <div className="detail-page">
      <h1>Crewmate: {crewmate.name}</h1>

      <h2>Stats:</h2>
      <p>Category: {crewmate.category}</p>
      <p>Color: {crewmate.color}</p>
      <p>Speed: {crewmate.speed} mph</p>

      {category && <p className="category-description">{category.description}</p>}

      <p className="speed-comment">{getSpeedComment(crewmate.speed)}</p>

      <Link to={`/crewmate/${crewmate.id}/edit`} className="button-link">
        Wanna edit this Crewmate?
      </Link>
    </div>
  )
}

export default CrewmateDetail
