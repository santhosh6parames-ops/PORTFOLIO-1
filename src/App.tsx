import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import {
  ArrowDownRight, ArrowUpRight, Asterisk, Braces, Code2, Copy, Cpu, Database, Hand,
  Github, Linkedin, Mail, Sparkles,
} from 'lucide-react'
import {
  SiPython, SiReact, SiTypescript, SiTensorflow, SiMongodb,
  SiNodedotjs, SiScikitlearn, SiMysql,
} from 'react-icons/si'

const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path}`

const projects = [
  {
    number: '01', title: 'LearnLens AI', type: 'PERSONALIZED LEARNING',
    description: 'Upload your notes and ask questions grounded in them. LearnLens brings the right passages back as you study, then helps you review what you’ve learned.',
    stack: ['Python', 'Streamlit', 'Gemini API', 'RAG', 'Embeddings'],
    href: 'https://github.com/santhosh6parames-ops/LearnLens', image: assetUrl('images/projects/learnlens-rag.png'), mark: 'L', tone: 'orange',
    specs: ['Top 4 passages per response', '120-chunk index limit'],
  },
  {
    number: '02', title: 'Intelligent Timetable', type: 'ACADEMIC SCHEDULING',
    description: 'Building a school timetable means balancing classes, people, and available time. This app helps organize schedules around the requirements schools set.',
    stack: ['React', 'TypeScript', 'Optimization', 'Scheduling'],
    href: 'https://github.com/santhosh6parames-ops/SCHOOL-timetable-management', image: assetUrl('images/projects/ai-timetable.png'), mark: 'T', tone: 'blue',
  },
  {
    number: '03', title: 'Hand Gesture Drawing', type: 'COMPUTER VISION',
    description: 'Turn your webcam and hand movements into a drawing surface. Sketch in the air, then switch colors, erase, clear the canvas, or save your drawing.',
    stack: ['Python', 'OpenCV', 'MediaPipe Hands', 'NumPy'],
    href: 'https://github.com/santhosh6parames-ops/Handgesture-Drawing', mark: '✳', tone: 'green',
    specs: ['Real-time hand tracking', 'Live stroke overlay'],
  },
]

const skills = [
  { name: 'Python', Icon: SiPython, className: 'float-python' },
  { name: 'React', Icon: SiReact, className: 'float-react' },
  { name: 'TypeScript', Icon: SiTypescript, className: 'float-ts' },
  { name: 'TensorFlow', Icon: SiTensorflow, className: 'float-tf' },
  { name: 'MongoDB', Icon: SiMongodb, className: 'float-mongo' },
  { name: 'Node.js', Icon: SiNodedotjs, className: 'float-node' },
  { name: 'Scikit-learn', Icon: SiScikitlearn, className: 'float-sklearn' },
  { name: 'MySQL', Icon: SiMysql, className: 'float-mysql' },
]

const achievements = [
  ['2026', '3rd Prize', 'Ideathon · Kongu Engineering College'],
  ['2025', 'Runner-up', 'Thinkathon · Kongu Engineering College'],
  ['NATIONAL', 'Finalist', 'HackSprint 2.0 · selected among 1,500 teams'],
  ['LEADERSHIP', 'IEF Convener', 'AI & ML Department'],
  ['45 HOURS', 'HCLTech Training', 'AI, LLM & Deep Learning'],
  ['2025 — 2026', '2× State Runner-up', 'CENTIES state-level cricket'],
  ['2026', '2nd Runner-up', 'Engineering Premier League · Vellalar College'],
]

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
}

function App() {
  const reduceMotion = useReducedMotion()
  const [copyState, setCopyState] = useState('')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText('santhosh6parames@gmail.com')
      setCopyState('Email copied')
      window.setTimeout(() => setCopyState(''), 2200)
    } catch {
      setCopyState('Copy unavailable — use the email link')
      window.setTimeout(() => setCopyState(''), 3000)
    }
  }

  return (
    <main>
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="SP — Santhosh Parameswaran, home">SP</a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a>
          <a className="nav-cv" href="mailto:santhosh6parames@gmail.com?subject=Request%20for%20CV">Request CV</a>
        </nav>
        <a className="availability" href="mailto:santhosh6parames@gmail.com" aria-label="Email Santhosh"><i aria-hidden="true" /><Mail className="header-mail" aria-hidden="true" size={17} /> AI &amp; ML · KONGU</a>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-orbit orbit-one" aria-hidden="true" />
        <div className="hero-orbit orbit-two" aria-hidden="true" />
        <div className="eclipse" aria-hidden="true"><div className="eclipse-core" /></div>
        <div className="hero-glow" aria-hidden="true" />
        {skills.map(({ name, Icon, className }, index) => (
          <motion.div
            className={`skill-float ${className}`}
            key={name}
            aria-hidden="true"
            title={name}
            animate={reduceMotion ? undefined : { y: [0, index % 2 ? -10 : 10, 0], rotate: [0, index % 2 ? 3 : -3, 0] }}
            transition={{ duration: 5 + (index % 3), repeat: Infinity, ease: 'easeInOut', delay: index * 0.15 }}
          ><Icon aria-hidden="true" /></motion.div>
        ))}
        <div className="hero-copy">
          <motion.p className="eyebrow" initial="hidden" animate="show" variants={reveal}><span className="eyebrow-line" /> AI / ML ENGINEER <span className="eyebrow-location">BASED IN INDIA</span></motion.p>
          <motion.h1 className="hero-name" initial="hidden" animate="show" variants={{ ...reveal, show: { ...reveal.show, transition: { duration: 0.85, delay: 0.12 } } }}>
            <span>Santhosh</span><span>Parameswaran</span>
          </motion.h1>
          <motion.p className="hero-degree" initial="hidden" animate="show" variants={{ ...reveal, show: { ...reveal.show, transition: { duration: 0.7, delay: 0.28 } } }}>
            AI &amp; ML Undergraduate <span>·</span> B.Tech, Kongu Engineering College
          </motion.p>
          <motion.p className="hero-tagline" initial="hidden" animate="show" variants={{ ...reveal, show: { ...reveal.show, transition: { duration: 0.7, delay: 0.36 } } }}>
            I build AI that works in the real world.
          </motion.p>
          <motion.div className="hero-actions" initial="hidden" animate="show" variants={{ ...reveal, show: { ...reveal.show, transition: { duration: 0.7, delay: 0.4 } } }}>
            <a className="button button-primary" href="#work">Explore my work <ArrowDownRight size={16} /></a>
            <a className="text-link" href="mailto:santhosh6parames@gmail.com">Let’s talk <ArrowUpRight size={15} /></a>
          </motion.div>
        </div>
        <div className="hero-bottom"><span>00 — INTRODUCTION</span><span>SCROLL TO EXPLORE <ArrowDownRight size={13} /></span></div>
      </section>

      <section className="intro section-wrap" id="about">
        <motion.div className="section-label" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.5 }}><span>01</span> A LITTLE ABOUT ME</motion.div>
        <motion.div className="intro-content" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
          <h2>Curious by nature.<br /><span>Builder by instinct.</span></h2>
          <div className="intro-copy">
            <p>I’m a third-year B.Tech student in AI &amp; ML at Kongu Engineering College. I enjoy taking an idea from a notebook and turning it into software people can actually use.</p>
            <p>I’m curious about machine learning, generative AI, and full-stack development—especially LLMs and RAG. I like making powerful tools feel simple, useful, and grounded in real needs.</p>
            <a className="arrow-link" href="https://www.linkedin.com/in/santhosh-parameswaran-b37462329/" target="_blank" rel="noreferrer">More about me <ArrowUpRight size={15} /></a>
          </div>
        </motion.div>
        <motion.figure className="department-feature" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          <img src={assetUrl('images/santhosh-department.png')} alt="Santhosh standing outside the AI and ML department at Kongu Engineering College" loading="lazy" />
          <figcaption><span>AT KONGU ENGINEERING COLLEGE</span><strong>Building the brains behind tomorrow’s software.</strong></figcaption>
        </motion.figure>
        <div className="expertise">
          <div><Code2 /><span>BUILD</span><p>Python · Java · TypeScript · React</p></div>
          <div><Sparkles /><span>EXPLORE</span><p>Machine learning · LLMs · RAG</p></div>
          <div><Database /><span>CONNECT</span><p>Embeddings · APIs · Databases</p></div>
          <div><Cpu /><span>SHIP</span><p>Useful products · thoughtful UX</p></div>
        </div>
      </section>

      <section className="work section-wrap" id="work">
        <div className="work-heading">
          <motion.div className="section-label" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }}><span>02</span> SELECTED PROJECTS</motion.div>
          <motion.h2 variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }}>A few things I’ve <em>built.</em></motion.h2>
          <p>From study support to smarter schedules, these projects explore how software can make everyday tasks a little easier.</p>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <motion.article className={`project-card ${project.tone}`} key={project.number}
              variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} transition={{ delay: index % 2 * 0.12 }}>
              <div className={`project-art ${project.image ? 'with-image' : ''}`}><span className="project-index">{project.number} <span>— {project.type}</span></span>{project.image ? <img className="project-cover" src={project.image} alt="" aria-hidden="true" loading="lazy" /> : <span className="project-mark"><Hand size={50} strokeWidth={1.25} aria-hidden="true" /></span>}<div className="art-rings" /></div>
              <div className="project-info"><div className="project-title-row"><h3>{project.title}</h3></div><p>{project.description}</p><div className="tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div>{project.specs && <p className="project-specs"><span>PROJECT SPECS</span>{project.specs.join(' · ')}</p>}<div className="project-links"><a className="project-source" href={project.href} target="_blank" rel="noreferrer">View source on GitHub <Github size={14} /><ArrowUpRight size={14} /></a></div></div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="skills-section section-wrap">
        <div className="skills-panel">
          <div className="section-label"><span>03</span> TOOLS I REACH FOR</div>
          <h2>The tools I use<br />to <em>make things.</em></h2>
          <p>My toolkit keeps growing with every problem I take on and every idea I bring to life.</p>
          <div className="skill-groups">
            <div><span>LANGUAGES</span><p>Python · Java · SQL · JavaScript · TypeScript</p></div>
            <div><span>AI / ML</span><p>Machine Learning · Deep Learning · TensorFlow · Scikit-learn</p></div>
            <div><span>GENERATIVE AI</span><p>LLMs · RAG · Embeddings · Semantic Search</p></div>
            <div><span>BUILD &amp; DATA</span><p>React · Node.js · Express · MongoDB · MySQL</p></div>
          </div>
        </div>
        <div className="skills-visual" aria-hidden="true"><div className="visual-sun" /><div className="visual-ring ring-a" /><div className="visual-ring ring-b" /><div className="visual-cross"><Asterisk /></div><span className="visual-label">LEARN / BUILD / REPEAT</span></div>
      </section>

      <section className="recognition section-wrap">
        <div className="recognition-heading"><div className="section-label"><span>04</span> BEYOND THE BUILD</div><h2>Milestones &amp;<br /><em>moments.</em></h2></div>
        <div className="achievement-list">{achievements.map(([year, title, detail]) => <div className="achievement" key={title + year}><span>{year}</span><strong>{title}</strong><p>{detail}</p></div>)}
          <figure className="sports-highlight"><img src={assetUrl('images/santhosh-trophy.png')} alt="Santhosh receiving a sports trophy" loading="lazy" /><figcaption><span>SPORTS MOMENT</span><strong>State-level cricket</strong><p>Runner-up in 2025 and 2026</p></figcaption></figure>
        </div>
      </section>

      <footer className="contact" id="contact">
        <div className="contact-inner section-wrap">
          <div className="section-label"><span>05</span> HAVE A GOOD PROBLEM?</div>
          <h2>Let’s make something<br /><em>matter.</em></h2>
          <div className="contact-actions"><a className="contact-email" href="mailto:santhosh6parames@gmail.com">santhosh6parames@gmail.com <ArrowUpRight /></a><button className="copy-email" type="button" onClick={copyEmail}><Copy size={15} /> Copy email</button></div><span className="copy-status" role="status" aria-live="polite">{copyState}</span>
          <div className="contact-bottom"><span><strong>Santhosh Parameswaran</strong> © 2026</span><div className="socials">
            <a href="https://github.com/santhosh6parames-ops" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
            <a href="https://www.linkedin.com/in/santhosh-parameswaran-b37462329/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
            <a href="https://leetcode.com/u/SANTHOSH_PARAMESWARAN/" target="_blank" rel="noreferrer" aria-label="LeetCode"><Braces /></a>
            <a href="mailto:santhosh6parames@gmail.com" aria-label="Email"><Mail /></a>
          </div><a className="back-top" href="#top">BACK TO TOP ↑</a></div>
        </div>
      </footer>
    </main>
  )
}

export default App
