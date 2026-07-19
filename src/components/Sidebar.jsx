import { Link } from 'react-router'
import './Sidebar.css'

const navLinks = [
  { label: 'Crewmate Gallery', to: '/' },
  { label: 'Create a Crewmate!', to: '/create' },
]

function Sidebar() {
  return (
    <nav className="sidebar">
      <div className="sidebar-title">
        <span className="sidebar-title-emoji">🚀</span>
        <span>Crewmates</span>
      </div>
      <ul className="sidebar-links">
        {navLinks.map((link) => (
          <li key={link.to}>
            <Link to={link.to}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Sidebar
