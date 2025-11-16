const temperatureField=document.querySelector(".condition__temp")
const locationField=document.querySelector(".condition__location")
const dateTimeField=document.querySelector(".condition__dateTime")
const conditionField=document.querySelector(".condition__condition")
const searchField=document.querySelector(".searchbox")
const form=document.querySelector("form")
function updateDetails(temperature,location,dateTime,condition) {
    temperatureField.innerText=temperature
    locationField.innerText=location
    dateTimeField.innerText=dateTime
    conditionField.innerText=condition
}
const fetchResult=async(target)=>{
    let url=`http://api.weatherapi.com/v1/current.json?key=b62ebb61c6494356b69145717251710&q=${target}&aqi=no`
    const response=await fetch(url)
    const data=await response.json()
    let temperature=data.current.temp_c
    let location=data.location.name
    let dateTime=data.location.localtime
    let condition=data.current.condition.text
    updateDetails(temperature,location,dateTime,condition)
}
function searchForLocation(e) {
    e.preventDefault();
    const target=searchField.value 
    fetchResult(target)
}
form.addEventListener('submit',searchForLocation)
