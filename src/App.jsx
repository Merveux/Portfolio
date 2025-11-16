import {Routes,Route} from "react-router-dom"
import Home from "../components/Home.jsx"
import About from "../components/About.jsx"
import Contacts from "../components/Contacts.jsx"
function App() {
  return (
    <Routes>
<Route path="/" element={<Home/>}/>
<Route path="/About" element={<About/>}/>
<Route path="/Contacts" element={<Contacts/>}/>
    </Routes>
  );
}
export default App