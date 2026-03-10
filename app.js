const apiKey = "7ed718aa16cc08a426abb500a8daad7a";

let chart;

async function getWeather(){

const city = document.getElementById("city").value;

const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

const response = await fetch(url);

const data = await response.json();

if(data.cod !== "200"){
alert("City not found");
return;
}

document.getElementById("temperature").innerText =
"Temperature: " + data.list[0].main.temp + " °C";

document.getElementById("humidity").innerText =
"Humidity: " + data.list[0].main.humidity + " %";

document.getElementById("wind").innerText =
"Wind Speed: " + data.list[0].wind.speed + " m/s";

document.getElementById("condition").innerText =
"Condition: " + data.list[0].weather[0].main;

const temps = data.list.slice(0,8).map(item => item.main.temp);

const labels = data.list.slice(0,8).map(item =>
new Date(item.dt_txt).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})
);

drawChart(labels,temps);

}

function drawChart(labels,temps){

if(chart){
chart.destroy();
}

chart = new Chart(document.getElementById("weatherChart"),{

type:"line",

data:{
labels:labels,
datasets:[{
label:"Temperature °C",
data:temps,
borderWidth:2
}]
}

});

}