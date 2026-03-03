import "./Skills.css";

const Skills = ({ data }) => {
  const { frontend = [], backend = [], tools = [], database } = data || {};

  const cards = [
    { title: "Frontend", items: frontend },
    { title: "Backend", items: backend },
    { title: "Tools", items: tools },
    { title: "Database", items: database ? [database] : [] },
  ];

  return (
    <div className="skills" id="skills">
      <div><h1>SKILLS</h1></div>
      <div className="cards-wrapper">
        {cards.map((card, index) => (
          <section
            key={index}
            className="card"
            style={{ "--before-content": `"${card.title}"` }}
          >
            <div className="skl">
              {card.items.map((item, i) => (
                <h3 key={i}>{item}</h3>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default Skills;
