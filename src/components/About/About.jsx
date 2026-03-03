import "./About.css"


const About=({data:{title,description}})=>{
    return(
        <div className="about" id="about">
            <h1>{title}</h1>
            <section className="about-section">
                <h2> MY INTRODUCTION</h2>
                <p>{description}</p>
            </section>
        </div>
    )
}


export default About