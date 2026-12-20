import Navbar from "./component/layout/Navbar"
import About from "./component/section/About/About"
import Project from "./component/section/Project/Project"
import Skill from "./component/section/Skills"
import Contact from "./component/section/Contact/Contact"
import Footer from "./component/layout/Footer"
import './index.css'

function App() {

  return (
    <>
      <Navbar />
      <div id="about">
        <About />
      </div>  
      <div id="projects">
        <Project />
      </div>  
      <div id="skills">
        <Skill />
      </div>
      <div id="contact">
        <Contact />
      </div>
      <div id="footer">
        <Footer />
      </div>
    </>
  )
}

export default App
