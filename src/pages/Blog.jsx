import Navbar from "../pages/Navbar.jsx"
import "./Icon.css"
import Icon from "../pages/Icon.jsx"
import {useState} from "react"
function Blog() {
    const data=[
        {url:"https://sherocksatcollege.com/calendar-blocking-working-college-students/",id:1,title:"Time Management",imagelink:"https://th.bing.com/th/id/OIP.-fS-6SCJ_3_ZKEAxEoJV3QHaHa?w=175&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1"},{url:"https://sherocksatcollege.com/take-cornell-notes-different-college-classes/",id:2,title:"TAKING BETTER NOTES",imagelink:"https://th.bing.com/th/id/OIP.1HJJsJGAErTsco5k4DxcbAHaHa?w=161&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1"},{url:"https://sherocksatcollege.com/use-cornell-notes-study-exam/",id:3,title:"STUDYING FOR AN EXAM",imagelink:"https://th.bing.com/th/id/OIP.kb5ybdczbbBIafHcZcr5uAHaHa?w=180&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1"}
    ]
    const[load,setLoad]=useState(true)
    const[searchQuery,setSearchQuery]=useState("")
    const filtereddata=data.filter((data)=>data.title.toLowerCase().startsWith(searchQuery.toLowerCase()))
    function customize() {
        id=data.length 
        title=prompt("Enter the title:")
        imagelink=prompt("Enter the image link:")
        url=prompt("Enter the URL:")
        newobject={id:id,title:title,imagelink:imagelink,url:url}
        data.append(newobject)
    }
    return (
    <div>
        <Navbar/>
        <div className="searchbar">
        <input type="txt" placeholder="Search For Informations" onChange={(e)=>{setSearchQuery(e.target.value)}}/>
        <button onClick={()=>{setLoad(false)}}>SEARCH</button>
        </div>
        {load?data.map((data)=>(<Icon data={data} key={data.id}/>)):filtereddata.map((data)=>(<Icon data={data} key={data.id}/>))}
        <div className="appenddata">
        <button onClick={()=>{customize()}}>APPEND DATA</button>
        </div>
    </div>
    );
}
export default Blog;