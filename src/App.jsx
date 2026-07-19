import { Routes, Route } from 'react-router'
import Sidebar from './components/Sidebar'
import CrewmateGallery from './pages/CrewmateGallery'
import CreateCrewmate from './pages/CreateCrewmate'
import './App.css'

function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="app-content">
        <Routes>
          <Route path="/" element={<CrewmateGallery />} />
          <Route path="/create" element={<CreateCrewmate />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
