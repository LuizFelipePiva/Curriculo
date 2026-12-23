import { Link } from 'react-router'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { FiArrowUpRight, FiMail, FiMapPin } from 'react-icons/fi'
import DeveloperIllustration from './DeveloperIllustration.jsx'
import './HomePage.css'

const skills = ['React', 'JavaScript', 'Python', 'Node.js']

export default function HomePage() {
  return (
    <section className="home-page">
      <div className="home-copy">
        <p className="home-eyebrow">Luiz Felipe Loro Piva</p>
        <h1>Desenvolvedor<br /><span>de Software</span></h1>
        <p className="home-role">Estudante de Ciência da Computação<span className="typing-cursor" /></p>
        <p className="home-description">
          Busco oportunidades em desenvolvimento web para criar soluções eficientes, aprender continuamente e colaborar com equipes.
        </p>
        <p className="home-location"><FiMapPin aria-hidden="true" /> Poços de Caldas, MG</p>
        <ul className="skill-pills" aria-label="Principais tecnologias">
          {skills.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>
        <div className="home-buttons">
          <Link className="hero-button hero-button-primary" to="/projetos">Projetos <FiArrowUpRight /></Link>
          <Link className="hero-button" to="/sobre">Sobre mim <FiArrowUpRight /></Link>
        </div>
        <div className="social-links" aria-label="Contato e redes sociais">
          <a href="https://github.com/LuizFelipePiva" target="_blank" rel="noreferrer" aria-label="GitHub de Luiz Felipe"><FaGithub /></a>
          <a href="https://linkedin.com/in/luiz-felipe-loro-piva" target="_blank" rel="noreferrer" aria-label="LinkedIn de Luiz Felipe"><FaLinkedinIn /></a>
          <a href="mailto:luizfelipepiva@gmail.com" aria-label="Enviar e-mail para Luiz Felipe"><FiMail /></a>
        </div>
      </div>
      <div className="home-art">
        <DeveloperIllustration />
      </div>
    </section>
  )
}
