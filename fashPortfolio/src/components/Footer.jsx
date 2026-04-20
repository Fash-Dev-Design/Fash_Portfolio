import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa'
import '../styles/Footer.css'

function Footer() {
  return (
    <footer>
      <h2>FASH.</h2>

      <ul>
        <li><a href="#hero">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#projects">Project</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <div className="footer-socials">
        <a href="#"><FaGithub /></a>
        <a href="#"><FaLinkedin /></a>
        <a href="#"><FaTwitter /></a>
        <a href="#"><FaInstagram /></a>
      </div>

      <p> &copy; 2019-2025 Personal. Made in Figma</p>
    </footer>
  )
}

export default Footer