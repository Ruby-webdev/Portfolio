import { RxHamburgerMenu } from "react-icons/rx"
import "./Navbar.css"
import { useState } from "react";


const Navbar = ({ data: { logo, links } }) => {

        const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="nav">
            <div className="logo"><h2>{logo}</h2></div>
            <div className={`nav_list ${isOpen ? "active" : ""}`}>
                <ul>
                    {links.map(({ path, name },index) => {
                        return (
                            
                            <li key={index}> <a href={path} onClick={() => setIsOpen(false)}>{name}</a></li>
                        )
                    })}
                </ul>
            </div>
             <RxHamburgerMenu className="menu-toggle" onClick={()=> setIsOpen(!isOpen)}/>
        </div>
    )
}


export default Navbar