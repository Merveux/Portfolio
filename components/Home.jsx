import Navbartop from "/components/Navbartop.jsx"
import MAVPro from "/components/MAVPro.jpg"
import "./Home.css"
import {Middle,Middle2} from "/components/Middle.jsx"
import Navbardown from "/components/Navbardown.jsx"
function Home() {
    return (
<>
<Navbartop/>
<div className="container">
    <div className="container__paragraph">
<p>I am a student at the <div className="college">University of Rwanda, College of Science and Technology</div>, pursuing my 
    studies in <div className="college">computer engineering</div>. Alongside my academic journey, I work as a <div className="college">freelancing frontend developer</div>
    specializing in <div className="college">React.js</div>, where I design and build responsive, user-friendly web applications. My focus is on creating clean, scalable solutions that combine technical 
    precision with modern design principles.</p>
    </div>
    <div className="container__image">
       <img src={MAVPro} alt="image" length="110%" width="100%"/>
        <div className="text-image"><p>Frontend Developer</p></div>
    </div>
    </div>
  
    <Middle/>

    <Middle2/>
    <Navbardown/>
</>
    );
}
export default Home;