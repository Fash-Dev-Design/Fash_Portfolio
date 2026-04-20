import '../styles/About.css'
import heroPic from "../assets/heroPic.png"

function About() {
  return (
    <section id="about">
      <div className="about-image">
        <img src={heroPic} alt="about" />
      </div>

      <div className="about-content">
        <h2>About <span>Me</span></h2>
        <p>I am a passionate and self-motivated Frontend Developer who specialises in full stack development. I am very enthusiastic about bringing the technical and visual aspects of digital products to life.</p>
        <p>I started my journey as a web developer in 2020 and since then I have been growing and evolving as a developer, taking on new challenges and learning new technologies along the way.</p>
        <p>When I'm not in full developer mode you can find me hovering around on niche hacker forums, reading about early computing history and sharing knowledge with other developers.</p>
      </div>
    </section>
  )
}

export default About;