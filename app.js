let KEY = '8381bde3b01a162ed81d52c0f43bb07d'
let card = document.getElementById('card')

function getWeather(city){
let request = new XMLHttpRequest()

request.addEventListener('readystatechange', ()=>{
    console.log(request.readyState);
    if(request.readyState == 4){
        let cityName = JSON.parse(request.responseText) 
        console.log(cityName);

        let tempNum = Math.floor(cityName.main.temp)
        card.innerHTML = `
        <h2>${cityName.name}</h2>
        <h1>${tempNum} °C</h1>
        <img src='https://openweathermap.org/img/wn/${cityName.weather[0].icon}@2x.png' />
        `
    }
    else if(request.readyState == 1){
        console.log('Loading...');
    }
})
 
request.open('GET', `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${KEY}&units=metric`)
request.send()

}


