function Toeat({toggleopen},{toggleclose}) {
    return (
<button onClick={()=>{toggleopen()}}>Greet the world</button>
<button onClick={()=>{toggleclose()}}>Ungreet the world</button>
    );
}
export default Toeat;