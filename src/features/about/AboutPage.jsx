import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import DeveloperIllustration from '../home/DeveloperIllustration.jsx'
import './AboutPage.css'

const technicalSkills = [
  'JavaScript', 'React', 'HTML', 'CSS', 'SQL', 'Git e GitHub',
  'Python', 'Node.js', 'Express.js', 'APIs REST', 'FlutterFlow', 'Firebase',
]

const strengths = ['Trabalho em equipe', 'Proatividade', 'Aprendizado rápido', 'Adaptabilidade']

export default function AboutPage() {
  return (
    <section className="feature-page about-page">
      <header className="subpage-hero">
        <p className="section-pill">Quem sou eu</p>
        <h1>Sobre <span>mim</span></h1>
        <p>Estudante de Ciência da Computação na PUC Minas e estagiário no projeto PUCTEC.</p>
      </header>

      <div className="about-layout">
        <div className="about-copy">
          <p>Sou Luiz Felipe Loro Piva e busco uma oportunidade em desenvolvimento de software, com foco em desenvolvimento web. Quero aplicar meus conhecimentos técnicos, contribuir para soluções eficientes e continuar aprendendo em colaboração com outras pessoas.</p>
          <p>No PUCTEC, participo do desenvolvimento de MVPs para startups em frentes web, mobile e de recuperação aumentada por geração (RAG).</p>

          <div className="about-highlights" aria-label="Frentes de desenvolvimento">
            <article><strong>Web</strong><span>React e JavaScript</span></article>
            <article><strong>Mobile</strong><span>FlutterFlow e Firebase</span></article>
            <article><strong>RAG</strong><span>Soluções com Python</span></article>
          </div>

          <div className="about-skills">
            <h2>Competências técnicas</h2>
            <ul>{technicalSkills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
          </div>

          <div className="about-skills about-strengths">
            <h2>Competências comportamentais</h2>
            <ul>{strengths.map((strength) => <li key={strength}>{strength}</li>)}</ul>
          </div>

          <div className="about-contact">
            <h2>Contato</h2>
            <p className="about-location"><FiMapPin aria-hidden="true" /> Poços de Caldas, Minas Gerais</p>
            <a href="mailto:luizfelipepiva@gmail.com"><FiMail aria-hidden="true" /> luizfelipepiva@gmail.com</a>
            <a href="tel:+5535992778901"><FiPhone aria-hidden="true" /> +55 35 9 9277-8901</a>
            <a href="https://github.com/LuizFelipePiva" target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" /> github.com/LuizFelipePiva</a>
            <a href="https://linkedin.com/in/luiz-felipe-loro-piva" target="_blank" rel="noreferrer"><FaLinkedinIn aria-hidden="true" /> linkedin.com/in/luiz-felipe-loro-piva</a>
          </div>
        </div>

        <div className="about-art">
          <div className="about-art-glow" />
          <DeveloperIllustration />
          <div className="about-art-note"><span /> Aprendizado contínuo</div>
        </div>
      </div>
    </section>
  )
}