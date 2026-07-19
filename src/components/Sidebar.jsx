import { Link } from 'react-router'
import './Sidebar.css'

const navLinks = [
  { label: 'Crewmate Gallery', to: '/' },
  { label: 'Create a Crewmate!', to: '/create' },
]

function Sidebar() {
  return (
    <nav className="sidebar">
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
