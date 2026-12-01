
import './Task.css'

function Education() {
    return (
        <section id="education">

            <h2 className="education-title">
                My Education
            </h2>

            <p className="education-subtitle">
                My Academic Journey
            </p>

            <div className="education-container">

                <div className="education-card">
                    <span>2022 - 2026</span>

                    <h3>
                        B.Tech - Artificial Intelligence
                        & Data Science
                    </h3>

                    <h4>
                        Nalla Malla Reddy Engineering College
                    </h4>

                    <p>Hyderabad, Telangana</p>

                    <p className="marks">
                        CGPA: 8.9 / 10
                    </p>
                </div>

                <div className="education-card">
                    <span>2020-2022</span>

                    <h3>Intermediate </h3>

                    <h4>Smt.Kottam Manikyamma Junior College</h4>
                    <p>Gadwal, Telangana</p>

                    <p className="marks">
                        CGPA: 98 / 100
                    </p>

                    
                </div>

                <div className="education-card">
                    <span>2020</span>

                    <h3>Secondary School Education</h3>

                    <h4>Vishwa Bharathi High School</h4>
                    <p>Gadwal, Telangana</p>

                    <p className="marks">
                        CGPA: 10 / 10
                    </p>

                    
                </div>

            </div>

        </section>
    )
}

export default Education;
