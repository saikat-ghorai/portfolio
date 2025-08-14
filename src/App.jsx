import lLogo from './assets/L-logo.png';
import darkLogo from './assets/Dark_logo.png';
import dLogo from './assets/D-logo.png';
import About from './components/About'
import Header from './components/Header'
import Navbar from './components/Navbar'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Experiences from './components/Experiences';

function App() {

  return (
    <>
      <div>
        <Navbar />
        <Header />
        <About />
        <Skills />
        <Experiences />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </>
  )
}

export default App
