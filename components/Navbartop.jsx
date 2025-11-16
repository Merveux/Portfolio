import {Link} from "react-router-dom"
import "./Navbartop.css"
import About from "/components/About.jsx"
import Contacts from "/components/Contacts.jsx"
import Home from "/components/Home.jsx"
function Navbartop() {
    return (
<>
<nav>
<Link to="/" className="link">Home</Link>
<Link to="/About" className="link">About</Link>
<Link to="/Contacts" className="link">Contacts</Link>
</nav>
</>
    );
}
export default Navbartop;