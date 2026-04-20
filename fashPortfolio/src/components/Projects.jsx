import { FaExternalLinkAlt } from 'react-icons/fa'
import '../styles/Projects.css'

const projects = [
  {
    id: 1,
    number: "01",
    title: "Project One",
    description: "I am a passionate Frontend Developer who loves building clean and responsive web experiences. I enjoy turning designs into reality using HTML, CSS, JavaScript and React.",
    image: "https://placehold.co/500x350",
    link: "#"
  },
  {
    id: 2,
    number: "02",
    title: "Project Two",
    description: "I am a passionate Frontend Developer who loves building clean and responsive web experiences. I enjoy turning designs into reality using HTML, CSS, JavaScript and React.",
    image: "https://placehold.co/500x350",
    link: "#"
  },
  {
    id: 3,
    number: "03",
    title: "Project Three",
    description: "I am a passionate Frontend Developer who loves building clean and responsive web experiences. I enjoy turning designs into reality using HTML, CSS, JavaScript and React.",
    image: "https://placehold.co/500x350",
    link: "#"
  },
]

function Projects() {
  return (
    <section id="projects">
      <h2>My Projects</h2>

      <div className="projects-list">
        {projects.map((project) => (
          <div className="project-item" key={project.id}>
            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>
            <div className="project-content">
              <span>{project.number}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a href={project.link} target="_blank" rel="noreferrer">
                <FaExternalLinkAlt />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects