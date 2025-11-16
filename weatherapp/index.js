// http://api.weatherapi.com/v1/current.json?key=b62ebb61c6494356b69145717251710&q=Kigali&aqi=no
const temperatureField=document.querySelector(".temp");
const locationField=document.querySelector(".time_location p");
const dateandTimeField=document.querySelector(".time_location span");
const conditionField=document.querySelector(".condition p");
const searchField=document.querySelector(".search_area");
const form=document.querySelector("form");
form.addEventListener('submit',searchForLocation);
let target='Lucknow'
const fetchResults=async(target)=> {
  let url=`http://api.weatherapi.com/v1/current.json?key=b62ebb61c6494356b69145717251710&q=${target}&aqi=no`
  const response=await fetch(url)
  const data=await response.json()
  console.log(data)
  let locationName=data.location.name 
  let time=data.location.localtime
  let temp=data.current.temp_c
  let condition=data.current.condition.text
  updateDetails(temp,locationName,time,condition)
}
function updateDetails(temp,locationName,time,condition){
    temperatureField.innerText=temp;
    locationField.innerText=locationName;
    dateandTimeField.innerText=time;
    conditionField.innerText=condition;

}
function searchForLocation(e) {
    e.preventDefault()
    target=searchField.value
    fetchResults(target)
}   
fetchResults(target)