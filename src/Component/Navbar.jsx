import './Task.css'
function Navbar(){
    return(
        <nav>
        <div className='p'>
       
            <div className='l'>
                     <h3>Portfolio</h3>
                <ul>

            <li><a href="#home">Home</a></li>

            <li><a href="#about">About</a></li>
            <li><a href="#education">Education</a></li>

            <li><a href="#skills">Skills</a></li>

            <li><a href="#projects">Projects</a></li>

            

        </ul>
            </div>

        </div>
        </nav>
        
    )
}
export default Navbar;