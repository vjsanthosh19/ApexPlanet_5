function toggleDarkMode(){
document.body.classList.toggle("dark");
}

function calculateBudget(){

let cost=document.getElementById("destination").value;
let days=document.getElementById("days").value;

let total=cost*days;

document.getElementById("result").innerText=
"Estimated Trip Cost: ₹"+total;

}

function saveTrip(){

let trip=document.getElementById("tripName").value;

let trips=JSON.parse(localStorage.getItem("trips")) || [];

trips.push(trip);

localStorage.setItem("trips",JSON.stringify(trips));

displayTrips();

}

function displayTrips(){

let trips=JSON.parse(localStorage.getItem("trips")) || [];

let list=document.getElementById("tripList");

list.innerHTML="";

trips.forEach(function(t){

let li=document.createElement("li");

li.innerText=t;

list.appendChild(li);

});

}

displayTrips();