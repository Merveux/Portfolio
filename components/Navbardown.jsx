import "./Navbardown.css"
function Navbardown() {
    return (
<>
<div className="containerbottom">
    <div className="comment">
    <p>Leave Message:</p>
    <textarea className="commentbox" rows="5" cols="5" maxlength="40" name="comment"/>
    </div>
    <div className="midlinks">
        <a href="/" className="secondmidlinks">Home</a>
        <a href="/About" className="secondmidlinks">About</a>
        <a href="/Contacts" className="secondmidlinks">Contacts</a>
    </div>
    <div className="links">
    <a href="https://www.linkedin.com/in/kwizera-merveux-0b487b349/"><img className="bottomimage" src="https://shorturl.at/pLOuJ"/></a>
    <a href="https://www.instagram.com/kwizeramervinho/"><img className="bottomimage" src="https://shorturl.at/tOkGD"/></a>
    <a href="https://shorturl.at/IiJt1"><img className="bottomimage" src="https://shorturl.at/1feHI"/></a>
    </div>
</div>
</>
    );
}
export default Navbardown;