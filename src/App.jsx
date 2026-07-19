import { Routes, Route } from 'react-router'
import Sidebar from './components/Sidebar'
import CrewmateGallery from './pages/CrewmateGallery'
import './App.css'

function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="app-content">
        <Routes>
          <Route path="/" element={<CrewmateGallery />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
