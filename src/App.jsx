import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Projects from './pages/Projects'
import AboutMe from './pages/AboutMe'
import Contact from './pages/Contact'
import CV from './pages/CV'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/about" element={<AboutMe />} />
      <Route path="/cv" element={<CV />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  )
}

export default App
