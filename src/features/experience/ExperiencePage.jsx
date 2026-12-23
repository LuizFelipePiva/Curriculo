import { FiBookOpen, FiCode, FiZap } from 'react-icons/fi'
import './ExperiencePage.css'

const history = [
  {
    period: 'Jan 2026 – Dez 2026',
    role: 'Estagiário de desenvolvimento',
    company: 'Pontifícia Universidade Católica de Minas Gerais · PUCTEC',
    description: 'Atuação no desenvolvimento de MVPs para startups, com participação em frentes de aplicações web, mobile e soluções de recuperação aumentada por geração (RAG).',
    skills: ['React', 'Python', 'FlutterFlow', 'Firebase', 'RAG'],
  },
  {
    period: 'Jan 2023 – Jul 2027',
    role: 'Ciência da Computação · cursando',
    company: 'Pontifícia Universidade Católica de Minas Gerais · Poços de Caldas, MG',
    description: 'Formação em Ciência da Computação. Trabalho de diplomação aprovado sobre uma plataforma web para gerenciamento de projetos e atividades freelancer.',
    skills: ['Desenvolvimento Web', 'Trabalho de diplomação aprovado'],
  },
  {
    period: '2026',
    role: 'Trabalho de diplomação',
    company: 'Pontifícia Universidade Católica de Minas Gerais · Poços de Caldas, MG',
    description: 'Tema do trabalho de diplomação: uma plataforma web para gerenciamento de projetos e atividades freelancer.',
    skills: ['Desenvolvimento Web', 'Trabalho de diplomação aprovado'],
  }
]

const courses = [
  'Python 3 do básico ao avançado, com projetos reais · 141 horas',
  'React do zero à maestria, com hooks, router, API e projetos · 32 horas',
  'Web Frontend: HTML5, CSS3, JavaScript e 10 projetos · 132,5 horas',
]

export default function ExperiencePage() {
  return (
    <section className="feature-page experience-page">
      <header className="subpage-hero">
        <p className="section-pill">Minha jornada</p>
        <h1>Experiência e <span>formação</span></h1>
        <p>Minha atuação no PUCTEC, a graduação em Ciência da Computação e cursos complementares.</p>
      </header>

      <div className="experience-layout">
        <div>
          <div className="experience-timeline">
            {history.map((item) => (
              <article className="experience-card" key={item.role}>
                <span className="experience-node" />
                <div className="experience-card-head">
                  <div><h2>{item.role}</h2><p>{item.company} <span>·</span> {item.period}</p></div>
                  <FiCode aria-hidden="true" />
                </div>
                <p className="experience-description">{item.description}</p>
                <div className="experience-tags">{item.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </article>
            ))}
          </div>

          <section className="course-list" aria-labelledby="course-list-title">
            <h2 id="course-list-title"><FiBookOpen aria-hidden="true" /> Cursos complementares</h2>
            <ul>{courses.map((course) => <li key={course}>{course}</li>)}</ul>
          </section>
        </div>

        <aside className="experience-visual" aria-label="Áreas de trabalho">
          <div className="experience-code-card">
            <div className="code-dots"><i /><i /><i /><span>experiencia.js</span></div>
            <pre><span>const</span> areas = {'{'}{'\n'}  web: <b>&quot;React + JavaScript + Python&quot;</b>,{'\n'}  mobile: <b>&quot;FlutterFlow&quot;</b>,{'\n'}  pesquisa: <b>&quot;RAG&quot;</b>{'\n'}{'}'}</pre>
          </div>
          <div className="experience-chip chip-delivery"><FiZap /><span><b>PUCTEC</b><small>MVPs para startups</small></span></div>
          <div className="experience-chip chip-layers"><FiBookOpen /><span><b>PUC Minas</b><small>Ciência da Computação</small></span></div>
          <div className="experience-glow" />
        </aside>
      </div>
    </section>
  )
}
