import "./Hero.css"
import RESUME from "../../../public/assets/Myresume.pdf"
// import PROFILEPIC from "../../../public/assets/pic2.png"
import  pic from "../../../public/assets/p7.jpeg"
import { FaArrowRight } from "react-icons/fa"

const Hero=({data:{name,role,description,btn_txt}})=>{
    return(
        <div className="hero_section" id="home">
            <div className="herodata">
                <h2>_____{name}</h2>
                <h1>{role}</h1><br />
                <p>{description}</p>
                <button><a href={RESUME} download={RESUME} > {btn_txt}</a> <FaArrowRight className="arrow"/></button>
                <hr />
            </div>
           <img  className="profilepic"src={pic} alt="" /></div>
    )
}


export default Hero