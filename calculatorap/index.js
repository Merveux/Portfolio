const display=document.querySelector(".calculator__display")
const buttons=document.querySelectorAll("button")
buttons.forEach((item)=>{
    item.onclick=()=>{
        if(item.id=="clear") {
            display.innerText='';
        }
        else if(item.id=="backspace") {
            let string=display.innerText.toString();
            display.innerText=display.innerText.slice(0,string.length-1);
        }
        else if(item.id=="equal"&&display.innerText!='') {
            display.innerText=eval(display.innerText);
        }
        else if(item.id=="equal"&&display.innerText==='') {
            display.innerText="Please Enter The Number To Calculate";
            setTimeout(()=>display.innerText='',2000);
        }
        else {
            display.innerText+=item.id;
        }
    }
})