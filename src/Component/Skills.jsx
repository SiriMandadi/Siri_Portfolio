
import './Task.css'

function Skills() {
    return (
        <section id="skills">

            <h2 className="skills-title">My Skills</h2>

            <p className="skills-subtitle">
                Technologies I Work With
            </p>

            <div className="skills-container">

                <div className="skill-card">
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML"/>
                    <h3>HTML</h3>
                </div>

                <div className="skill-card">
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS"/>
                    <h3>CSS</h3>
                </div>

                <div className="skill-card">
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript"/>
                    <h3>JavaScript</h3>
                </div>

                <div className="skill-card">
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python"/>
                    <h3>Python</h3>
                </div>

                <div className="skill-card">
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" alt="Bootstrap"/>
                    <h3>Bootstrap</h3>
                </div>

                <div className="skill-card">
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React"/>
                    <h3>React JS</h3>
                </div>

            </div>

        </section>
    )
}

export default Skills;
