import firstvid from "/components/firstvid.mp4"
import secondvid from "/components/secondvid.mp4"
import {useNavigate} from "react-router-dom"
import "./Middle.css"
function Middle() {
    return (
<div className="container">
    <div className="container-first">
        <video src={firstvid} controls loop  poster="" width="609px"></video>
        <div className="text-video">Please Contact Me!</div>
    </div>
    <div className="container-second">
        <video src={secondvid} controls loop poster="" width="608px"></video>
        <div className="text-video2">What is Frontend Development?</div>
    </div>
</div>
    );
}
function Middle2() {
    const navigate=useNavigate()
    return (
<>
<div className="holder">
<div className="linked">
    <p>HTML</p>
    <div className="href">
  <a href="https://shorturl.at/Sj4SJ" target="_blank" className="href2">View</a>
  </div>
</div>
<div className="linked">
    <p>CSS</p>
    <div className="href">
    <a href="https://shorturl.at/p4Sgx" target="_blank"className="href2">View</a>
    </div>
</div>
<div className="linked">
    <p>Javascript</p>
    <div className="href">
    <a href="https://shorturl.at/XkiDH" target="_blank"className="href2">View</a>
    </div>
</div>
</div>
</>
    );
}
export {Middle,Middle2}