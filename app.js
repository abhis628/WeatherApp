
const apiKey="928ccd716ff26863b9e4f99ddb915537";

async function getWeather() {
    const city=document.getElementById("city").value;
    const result=document.getElementById("weatherResult");
    const loading=document.getElementById("loading");

    if(!city)return alert("Enter city");

    loading.style.display="block";
    result.innerHTML="";
    try{
        const res=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);

        if(!res.ok)throw new Error();

        const data=await res.json();

        result.innerHTML=`
        <h2>${data.name}</h2>
        <P>${data.main.temp}  °C</p>
        <p>${data.weather[0].main}</p>
        <p> Humidity: ${data.main.humidity}%</p>
        `;
    }
    catch{
        result.innerHTML="City not found";
    }finally{
        loading.style.display="none"
    }
    
}