import { useState } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import './ProjectsPage.css'

const filters = ['Todos', 'Estágio', 'Acadêmico']

const projects = [
  {
    number: '01',
    category: 'Estágio',
    name: 'MVPs · PUCTEC',
    summary: 'Participação no desenvolvimento de produtos mínimos viáveis para startups, nas frentes web, mobile e RAG.',
    technologies: ['React', 'Python', 'FlutterFlow', 'Firebase', 'RAG'],
    status: 'Experiência de estágio · 2026',
    variant: 'analytics',
    link: 'https://github.com/LuizFelipePiva'
  },
  {
    number: '02',
    category: 'Acadêmico',
    name: 'WorkFlow - Plataforma para projetos freelancer',
    summary: 'Tema do trabalho de diplomação: uma plataforma web para gerenciamento de projetos e atividades freelancer.',
    technologies: ['Trabalho de diplomação aprovado', 'JavaScript', 'Node.js', 'React', 'MySQL', 'Express', 'Router', 'API Rest', 'Axios', 'JWT', 'Tailwind CSS', 'Router', ],
    status: 'Ciência da Computação · PUC Minas',
    variant: 'management',
    link: 'https://github.com/LuizFelipePiva/Projeto-WorkFlow'
  },
  {
    number: '03',
    category: 'Acadêmico',
    name: 'InsightFlow - Plataforma de avaliação escolar anônima',
    summary: 'Plataforma de avaliação escolar anônima que permite que alunos e professores avaliem a estrutura da escola de forma segura, objetiva e totalmente confidencial.',
    technologies: ['MySQL', 'VB.NET', 'JavaScript', 'HTML', 'CSS', 'Bootstrap', 'ASP.NET'],
    status: 'Ciência da Computação · PUC Minas',
    variant: 'management',
    link: 'https://github.com/LuizFelipePiva/Projeto-InsightFlow'
  },
  {
    number: '04',
    category: 'Acadêmico',
    name: 'API de Automação e Web Scraping',
    summary: 'API REST que recebe credenciais via POST, realiza login automatizado em sistemas web e extrai dados de tabelas dinâmicas utilizando Puppeteer, salvando o retorno estruturado em JSON.',
    technologies: ['JavaScript', 'Node.js', 'Puppeteer', 'Express', 'Router', 'API Rest'],
    status: 'Desafio técnico · Web scraping',
    variant: 'analytics',
    link: 'https://github.com/LuizFelipePiva/Desafio-Tecnico'
  },
]

function ProjectPreview({ variant }) {
  if (variant === 'management') {
    return (
      <div className={`project-art project-art-${variant}`} aria-hidden="true">
        <div className="management-board">
          <div className="board-column"><i /><b /><b /></div>
          <div className="board-column"><i /><b /><b /></div>
          <div className="board-column"><i /><b /><b /></div>
        </div>
      </div>
    )
  }

  return (
    <div className={`project-art project-art-${variant}`} aria-hidden="true">
      <div className="finance-screen">
        <div className="screen-sidebar"><i /><i /><i /><i /></div>
        <div className="screen-content">
          <div className="screen-title" />
          <div className="screen-stats"><i /><i /><i /></div>
          <div className="screen-graph"><i /><i /><i /><i /><i /><i /><i /></div>
        </div>
      </div>
    </div>
  )
}

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('Todos')
  const visibleProjects = activeFilter === 'Todos'
    ? projects
    : projects.filter((project) => project.category === activeFilter)

  return (
    <section className="feature-page projects-page">
      <header className="subpage-hero">
        <p className="section-pill">Meu trabalho</p>
        <h1>Projetos em <span>destaque</span></h1>
        <p>Atuação no PUCTEC e tema do trabalho de diplomação em Ciência da Computação.</p>
      </header>

      <div className="project-filters" role="group" aria-label="Filtrar projetos">
        {filters.map((filter) => (
          <button
            type="button"
            key={filter}
            className={activeFilter === filter ? 'active' : ''}
            aria-pressed={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="project-gallery" aria-live="polite">

        {visibleProjects.map((project) => (
          <a href={project.link} key={project.number}>
            <article className="gallery-card" key={project.number}>
              <ProjectPreview variant={project.variant} />
              <div className="gallery-card-copy">
                <p className="gallery-category">{project.category} <span>·</span> {project.number}</p>
                <h2>{project.name}</h2>
                <p className="gallery-summary">{project.summary}</p>
                <div className="gallery-technologies">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
                <div className="gallery-card-footer"><span>{project.status}</span><FiArrowUpRight aria-hidden="true" /></div>
              </div>
            </article>
          </a>
        ))}
      </div>
    </section>
  )
}
