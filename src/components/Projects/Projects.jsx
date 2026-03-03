import "./Projects.css"


const Projects = ({ data }) => {
    return (
        <div className="projects_heading" id="projects">
            <h2>PROJECTS</h2>

            <div className="projects">

                {data.map((project)=>{
                    return <div className="bank">
                        <h3>{project.title}</h3><br />
                        <p>{project.description}</p>
                        </div>
                })}
            </div>
        </div>
    )
}


export default Projects