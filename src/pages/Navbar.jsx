import {Link} from "react-router-dom"
import "./Navbar.css"
function Navbar() {
return (
<nav className="navigators">
<Link to="/" id="navihome">HOME</Link>
<Link to="/about" id="naviabout">ABOUT</Link>
<Link to="/blog" id="naviblog">BLOG</Link>
</nav>
);
}
export default Navbar;