const display=document.querySelector('#display')
const button=document.querySelectorAll('button')
button.forEach((item)=>{
    item.onclick= () => {
    if(item.id=='clear') {
        display.innerText=''
    }
    else if(item.id=='backspace') {
        let string=display.innerText.toString();
        display.innerText=string.slice(0,string.length-1)   
    }
    else if(display.innerText!='' && item.id=='equal') {
       display.innerText=eval(display.innerText)
    }
    else if(display.innerText=='' && item.id=="equal") {
        display.innerText="Please Enter Something into calculator";
        setTimeout(()=>display.innerText='',2000); 
    }
    else {
        display.innerText+=item.id
    }
    }
})
// The onclick event executes functionality when button is clicked
// The forEach() method calls a function for each element in an array
// In JavaScript, the substr() is  a string method that is used to extract a substring from a string, given a start position and length.
// The eval() function evaluates Javascript code represented as a string and returns it completion value.