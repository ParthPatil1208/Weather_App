// const today = new Date().toISOString().split("T")[0];

// const tomorrow = new Date();
// tomorrow.setDate(tomorrow.getDate() + 1);
// const tomorrowDate = tomorrow.toISOString().split("T")[0];
// const API_KEY="UQUCGK7P552742FRNEEU5P3YL";


// console.log(location);

// async function getweatherInfo(event){
//     event.preventDefault();
//     try{
//     const location=document.getElementById("city-select").value.trim();
//     const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/${today}/${tomorrowDate}?key=${API_KEY}`;
//     const response= await fetch(url);
//     const data=await response.json();
//      document.getElementById("city-name").textContent = `City: ${data.resolvedAddress}`;
//      document.querySelector(".temp").textContent =`Temperature: ${((data.days[0].temp - 32) * 5 / 9).toFixed(1)}°C`;
//      document.querySelector(".humidity").textContent=`Humidity: ${data.days[0].humidity}%`;
//      document.querySelector(".windspeed").textContent=`Windspeed:${data.days[0].windspeed}km/hr`;

//     } catch(err){
//         console.log(err);

//     }
// }
const today = new Date().toISOString().split("T")[0];

const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
const tomorrowDate = tomorrow.toISOString().split("T")[0];

const API_KEY = "UQUCGK7P552742FRNEEU5P3YL";

async function getweatherInfo(event) {
    event.preventDefault();

    try {
        const location = document.getElementById("city-select").value.trim();

        const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/${today}/${tomorrowDate}?key=${API_KEY}`;

        const response = await fetch(url);

        if (!response.ok) {
            if (response.status === 400) {
                console.log("City Not Found");
                document.getElementById("error").textContent="City Not Found Please Enter a Valid City"
            } else {
                console.log("Error:", response.status);
            }
            return;
        }

        const data = await response.json();

        document.getElementById("city-name").textContent =
            `City: ${data.resolvedAddress}`;

        document.querySelector(".temp").textContent =
            `Temperature: ${((data.days[0].temp - 32) * 5 / 9).toFixed(1)}°C`;

        document.querySelector(".humidity").textContent =
            `Humidity: ${data.days[0].humidity}%`;

        document.querySelector(".windspeed").textContent =
            `Windspeed: ${data.days[0].windspeed} km/hr`;

    } catch (err) {
        console.log("Fetch error:", err);
    }
}