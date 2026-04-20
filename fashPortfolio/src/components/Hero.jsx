import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa'
import '../styles/Hero.css'
import heroPic from "../assets/heroPic.png"

function Hero() {
  return (
    <section id="hero">
      <div className="hero-text">
        <p>Hello I'm <strong>FASH.</strong></p>
        <h1>Frontend Developer Based In Nigeria.</h1>
        <p>I am a passionate Frontend Developer who loves building clean and responsive web experiences. I enjoy turning designs into reality using HTML, CSS, JavaScript and React.</p>

        <div className="hero-socials">
          <a href="#"><FaGithub /></a>
          <a href="#"><FaLinkedin /></a>
          <a href="#"><FaTwitter /></a>
          <a href="#"><FaInstagram /></a>
        </div>
      </div>

      <div className="hero-image">
        <img src={heroPic} alt="hero" />
      </div>
    </section>
  )
}

export default Hero