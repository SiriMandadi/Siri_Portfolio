
import './Task.css'
import image from '../assets/s2.jpeg'
import About from './About'

function Home() {
    return (
        <section id="home" className="home">

            <h1 className="my-name">
                Hello, I'm <span>Siri Mandadi</span>
            </h1>

            <div className="home-container">

                <div className="home-image">
                    <img src={image} alt="Profile" />
                </div>

                <About />

            </div>

        </section>
    )
}

export default Home;
