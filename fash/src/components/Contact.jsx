import { FaEnvelope, FaPhone } from 'react-icons/fa'
import '../styles/Contact.css'

function Contact() {
  return (
    <section id="contact">
      <div className="contact-form">
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Email" />
        <input type="tel" placeholder="Your telephone (Optional)" />
        <textarea placeholder="Your Note (Optional)" rows="5"></textarea>
        <button>Get In Touch</button>

        <div className="contact-socials">
          <a href="#"><FaEnvelope /></a>
          <a href="#"><FaPhone /></a>
        </div>
      </div>

      <div className="contact-info">
        <h2>Let's talk for Something special</h2>
        <p>I seek to push the limits of creativity and innovation. Let's work together and create something amazing!</p>
        <div className="contact-details">
          <p><FaEnvelope /> abodutinfaruq65@gmail.com</p>
        </div>
      </div>
    </section>
  )
}

export default Contact