
import './Task.css'

function Projects() {
    return (
        <section id="projects">

            <h2 className="projects-title">My Projects</h2>

            <p className="projects-subtitle">
                Some of the projects I have worked on
            </p>

            <div className="projects-container">

                {/* Project 1 */}
                <div className="project-card">

                    <img
                        src="https://www.travancoreanalytics.com/wp-content/uploads/2024/03/Boost-Tourism-Sector-with-AR-Navigation-Technology-banner.png"
                        alt="Virtu tour"
                    />

                    <div className="project-info">
                        <h3>Virtu Tour</h3>

                        <p>
                              A web-based virtual reality tourism
                            platform that allows users to explore
                            tourist destinations virtually and
                            experience places through immersive
                            virtual environments.
                        </p>

                        <div className="tech">
                            <span>HTML</span>
                            <span>CSS</span>
                            <span>JavaScript</span>
                            {/* <span>React</span> */}
                        </div>

                        <button>View Project</button>
                    </div>

                </div>

                {/* Project 2 */}
                <div className="project-card">

                    <img
                        src="https://images.openai.com/static-rsc-4/ZyizfuHk5GFKVz3Vbr2z98-_ClP7XEzya1kuQ65JP12oNsf8epilkFIubva-ZNnA8NGB_KpS4r7nWqW_TZCZdzEY4RnaUihr8_e_hdtDkqD6SDF7pMHYpZmGMnluV0fvmDk3MEQrV_sajqHic11bc25LYAwJMxCkI7OP55M07qVZZRKoBzEvamCqTFhJOI4E?purpose=fullsize"
                        alt="Gait analysis"
                    />

                    <div className="project-info">
                        <h3> AI for Early Neurological Disorder Detection
            via Gait Analysis</h3>

                        <p>
                            An AI-based approach that analyzes human
            walking patterns (gait) to identify potential
            signs of neurological disorders at an early
            stage using machine learning techniques.
                        </p>

                        <div className="tech">
                            <span>Python</span>
            <span>Machine Learning</span>
            <span>Artificial Intelligence</span>
                        </div>

                        <button>View Project</button>
                    </div>

                </div>

                {/* Project 3 */}
                <div className="project-card">

                    <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7tl9U9du7_iKfh0kTq59u6p3RgZ5w-dVkIzONjBwfxg&s=10"
                        alt="Moodify"
                    />

                    <div className="project-info">
                        <h3>Moodify</h3>

                        <p>
                            Moodify is a simple and interactive web application that connects music with human emotions. It allows users to choose their mood, discover suitable songs, search for music and enjoy their favourite tracks.
                        </p>

                        <div className="tech">
                            <span>HTML</span>
                            <span>CSS</span>
                            <span>Javascript</span>
                        </div>

                        <button>View Project</button>
                    </div>

                </div>

            </div>

        </section>
    )
}

export default Projects;
