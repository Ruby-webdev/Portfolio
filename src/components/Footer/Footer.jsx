import "./Footer.css"


const Footer=({data:{text,socialLinks}})=>{
    return(
        <div className="footer" id="footer">
           <section className="fdata">
                <ul>{socialLinks.map((link)=>{
                    return <li><a href={link.url} target="_blank">{link.name}</a></li>
                })}</ul>
                {/* <h4>{text}</h4> */}
           </section>
        </div>
    )
}


export default Footer