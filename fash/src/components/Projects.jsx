import { FaExternalLinkAlt } from 'react-icons/fa'
import '../styles/Projects.css'
import projectOne from "../assets/Project1.png"
import projectTwo from "../assets/Project2.png"


const projects = [
  {
    id: 1,
    number: "01",
    title: "Project One",
    description: "A web application that allows teachers and administrators to track, manage and visualize student scores and performance. Built with a clean and intuitive interface for easy data management.",
    image: projectOne,
    link: "#"
  },
  {
    id: 2,
    number: "02",
    title: "Project Two",
    description: "A simple and efficient task management application that helps users organize their daily tasks. Features include adding, completing, deleting and pinning important tasks to the top to help boost productivity and stay on track.",
    image: projectTwo,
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