import { aboutData } from "../data/aboutData"
import { contactData } from "../data/contactData"
import { footerData } from "../data/footerData"
import { heroData } from "../data/heroData"
import { navItems } from "../data/navData"
import { projectsdata } from "../data/projectsData"
import { skillsData } from "../data/skillsData"

import About from "./About/About"
import Contact from "./Contact/Contact"
import Footer from "./Footer/Footer"
import Hero from "./Hero/Hero"
import Navbar from "./Navbar/Navbar"
import Projects from "./Projects/Projects"
import Skills from "./Skills/Skills"

const ParentOfAll=()=>{

    return(
        <div>
            <Navbar data={navItems}/>
            <Hero data={heroData}/>
            <About data={aboutData}/>
            <Skills data={skillsData}/>
            <Projects data={projectsdata}/>
            <Contact data={contactData}/>
            <Footer data={footerData}/>
        </div>
    )
}


export default ParentOfAll;