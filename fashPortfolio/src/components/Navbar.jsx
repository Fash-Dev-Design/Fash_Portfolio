import { useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'
import '../styles/Navbar.css'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav>
      <h1>FASH.</h1>

      <div className={`side-drawer ${isOpen ? 'open' : ''}`}>
        <button onClick={() => setIsOpen(false)} className="close-btn">
          <FaTimes />
        </button>
        <ul>
          <li><a href="#hero" onClick={() => setIsOpen(false)}>Home</a></li>
          <li><a href="#about" onClick={() => setIsOpen(false)}>About</a></li>
          <li><a href="#projects" onClick={() => setIsOpen(false)}>Project</a></li>
          <li><a href="#contact" onClick={() => setIsOpen(false)}>Contact</a></li>
        </ul>
      </div>

      {isOpen && <div className="overlay" onClick={() => setIsOpen(false)}></div>}

      <div className="nav-right">
        <ul className="nav-links">
            <li><a href="#hero">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Project</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <button onClick={() => setIsOpen(!isOpen)} className="hamburger">
          <FaBars />
        </button>
      </div>
    </nav>
  )
}

export default Navbar