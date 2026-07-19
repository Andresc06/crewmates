import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { supabase } from '../lib/supabaseClient'
import { getCrewmateColor } from '../lib/crewmateColors'
import crewmatesHero from '../assets/crewmates.webp'
import './CrewmateGallery.css'

function CrewmateGallery() {
  const [crewmates, setCrewmates] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadCrewmates() {
      const { data, error } = await supabase
        .from('crewmates')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error loading crewmates:', error)
      } else {
        setCrewmates(data)
      }

      setLoading(false)
    }

    loadCrewmates()
  }, [])

  if (loading) {
    return null
  }

  return (
    <div className="gallery-page">
      <img src={crewmatesHero} alt="A group of colorful crewmates" className="gallery-hero" />

      <h1>Your Crewmate Gallery!</h1>
      <p className="gallery-subtitle">
        Every crewmate you've created is suited up and waiting for their next mission.
      </p>

      {crewmates.length === 0 ? (
        <div className="empty-gallery">
          <p>You haven't made a crewmate yet!</p>
          <Link to="/create" className="button-link">
            Create one here!
          </Link>
        </div>
      ) : (
        <div className="crewmate-grid">
          {crewmates.map((crewmate) => {
            const color = getCrewmateColor(crewmate.color)

            return (
              <div
                key={crewmate.id}
                className="crewmate-card"
                style={{ '--crewmate-glow': color ? color.hex : '#ffffff' }}
              >
                <Link to={`/crewmate/${crewmate.id}`} className="crewmate-card-link">
                  <div className="crewmate-icon" />
                  <p>
                    Name of Crewmate: <span>{crewmate.name}</span>
                  </p>
                  <p>
                    Speed of Crewmate: <span>{crewmate.speed} mph</span>
                  </p>
                  <p>
                    Color of Crewmate: <span>{crewmate.color}</span>
                  </p>
                </Link>
                <Link to={`/crewmate/${crewmate.id}/edit`} className="button-link">
                  Edit Crewmate
                </Link>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default CrewmateGallery
