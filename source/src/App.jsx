import { useCallback, useEffect, useState } from 'react'
import { education, experience } from './content/profile.js'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Timeline from './components/Timeline.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import Interests from './components/Interests.jsx'
import Contact from './components/Contact.jsx'
import ProjectDetail from './components/ProjectDetail.jsx'

// A link such as  .../#project-fault  opens that project directly.
const fromHash = () => location.hash.match(/^#project-([a-z]+)$/)?.[1] ?? null

export default function App() {
  const [project, setProject] = useState(fromHash)
  useEffect(() => {
    const sync = () => setProject(fromHash())
    addEventListener('hashchange', sync)
    return () => removeEventListener('hashchange', sync)
  }, [])
  const setHash = (h) => { try { history.replaceState(null, '', h) } catch { /* the view still changes */ } }
  const openProject = useCallback((id) => { setProject(id); setHash(`#project-${id}`) }, [])
  const closeProject = useCallback(() => { setProject(null); setHash('#projects') }, [])

  return (
    <>
      <a href="#about" className="fixed left-4 top-3 z-50 -translate-y-20 rounded-md bg-accent px-4 py-2 font-medium [color:var(--color-base)] focus:translate-y-0">Skip to content</a>
      <Nav />
      <main>
        <Hero />
        <About openProject={openProject} />
        <Timeline id="education" heading="Education" items={education} tone="border-t border-line" />
        <Projects openProject={openProject} />
        <Skills openProject={openProject} />
        <Timeline id="experience" heading="Experience" items={experience} tone="border-y border-line bg-band" />
        <Interests />
      </main>
      <Contact />
      <ProjectDetail id={project} onClose={closeProject} onChange={openProject} />
    </>
  )
}
