import Header from './components/navigation/Header.jsx'
import Hero from './sections/Hero/Hero.jsx'
import About from './sections/About/About.jsx'
import Projects from './sections/Projects/Projects.jsx'
import Skills from './sections/Skills/Skills.jsx'
import Education from './sections/Education/Education.jsx'
import Contact from './sections/Contact/Contact.jsx'
import Footer from './components/common/Footer.jsx'
import BackToTop from './components/common/BackToTop.jsx'
import { useReveal } from './hooks/useReveal.js'
import './App.css'

function App() {
  useReveal()

  return (
    <>
      <a className="skip-link" href="#main-content">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="main-content" className="app-shell">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}

export default App
