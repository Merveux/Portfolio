import {useState} from "react";
function Counter({cr,cb}) {
    console.log({cr,cb});
    return (
        <>
<p>Rwanda:{cr}</p>
<p>Burundi:{cb}</p>
<button onClick={()=>{console.log("Sent")}}>
    SEND
</button>
<input type="txt" onChange={(event)=>{console.log(event.target.value)}}/>
</>
    );
}
export default Counter;
