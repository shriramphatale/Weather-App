const input = document.querySelector(".input-box");
const search_btn = document.querySelector("#search-btn");
const weather_img = document.querySelector(".weather-img");
const temperature = document.querySelector(".temperature");
const description = document.querySelector(".description");
const humidity = document.querySelector("#humidity");
const windspeed = document.querySelector("#windspeed");
const location_not_found = document.querySelector(".location-not-found");
const weather_body = document.querySelector(".weather-body");

async function checkweather(city){
    try{
        const api_key = "ba6a760089b2f233ee35290f7e743003";
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`

        const response = await fetch(url);
        const weather_data = await response.json();
        console.log(weather_data);

        showData(weather_data);

        return weather_data;
    }catch(err){
        console.log("catch error")
        return 'err';
    }
}

function showData(data){
        if(data.cod === `404`){
            location_not_found.style.display = "flex";
            weather_body.style.display = 'none';
            console.log("error");
            return;
        }

        location_not_found.style.display = "none";
        weather_body.style.display = 'flex';
        temperature.innerText = Math.round(data.main.temp-273.15)+'°C';
        description.innerText = data.weather[0].description;
        humidity.innerText = data.main.humidity+'%';
        windspeed.innerText = data.wind.speed+'Km/H';
        
        //updating image 
        if(data.weather[0].main=='Clouds'){
            weather_img.src="assets/cloud.png";
        }else if(data.weather[0].main=='Clear'){
            weather_img.src="assets/sun.png";
        }else if(data.weather[0].main=='Rain'){
            weather_img.src="assets/rain.png";
        }else if(data.weather[0].main=='Mist'){
            weather_img.src="assets/mist.png";
        }else if(data.weather[0].main=='Snow'){
            weather_img.src="assets/snow.png";
        }

}


search_btn.addEventListener('click',async ()=>{
    data = await checkweather(input.value);
   
})