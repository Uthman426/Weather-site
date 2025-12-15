import react, { useEffect, useState } from 'react';
import axios from 'axios';
import {Sun,CloudRain,Snowflake,CloudSnow} from "lucide-react"

const Api_key = "74ecd06b0cc76056189f81e185610aba";
const Weather = () => {
  const [city, setCity] = useState("lagos");
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  useEffect(() => {

    const fetchWeather = async () => {
      if (!city) return;
      setLoading(true);
    
    setError(null);
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${Api_key}&units=metric`;
    try {
      const response = await axios(url);
      console.log(response);
      const data = response.data
      console.log(data);
      setWeatherData(data);
    } catch (error) {
      setError("no city found");
    }
    setLoading(false);
  


  };

  fetchWeather();

}, [city]);
;
console.log(weatherData);


// const condition = weatherData.weather[0].main;
// console.log(condition);
    
    // const WeatherIcon = ({condition}) => {
    //   const Icon = getWeatherIcon[condition] || CloudRain; 
    //   return <Icon size={48} color="blue" />;

    // }


const handleSearch = (e) => {
  e.preventDefault();
  if (city.trim()) {
    setCity(city.trim());
    // setCity.current.value = "";
    setCity("");
  }
};
// const getWeatherIcon ={
//       clear : Sun,
//       rain : CloudRain,
//       snow : Snowflake,
//       clouds : CloudSnow
      
//     }
    const getIcon = (main) => {
    switch (main) {
      case "Clear":
        return <Sun className="w-12 h-12 text-yellow-500" fontSize={50}/>;
      case "Rain":
        return <CloudRain className="w-12 h-12 text-blue-500" fontSize={50} />;
      case "Snow":
        return <Snowflake className="w-12 h-12 text-cyan-300" fontSize={20} />;
      default:
        return <CloudSnow className="w-12 h-12 text-gray-500" fontSize={20} />;
    }
  };

   


return (
  <div className='background'>
  <div className='weather-container'>
    
    <div className='weather_input'>
      <form onSubmit={handleSearch}>
        <input className='inPuting' placeholder='Enter city name'
          value={city} onChange={(e) => setCity(e.target.value)} type="text" />
      </form>
    </div>
    <div className='weather-results'>
      {loading ? (<p>loading....</p> )  :
    error ? (<p>{error}</p> ): 
      

      weatherData ? (
        
        <div>
          <div className='lucide'>
            {getIcon(weatherData.weather[0].main)}
          </div>
          <div className='lagos'>
            <h2>{weatherData.name}</h2>
          {/* <span><WeatherIcon condition={condition} /></span> */}
          <p className='temp'> {weatherData.main.temp}°C |{weatherData.weather[0].description}</p>
          <p className='humidity'>Humidity: {weatherData.main.humidity} | Wind: {weatherData.wind.speed} m/s</p>
          
          </div>
          
          
          

        </div>
      ) : ""}
    </div>
  </div>
  </div>
);
};

export default Weather;


// const getWeatherIcon = (weather) => {
//   switch (weather) {
//     case 'Clear':
//       return <Sun className='weather-icon' />;
//     case 'Rain':
//       return <CloudRain className='weather-icon' />;
//     case 'Snow':
//       return <Snowflake className='weather-icon' />;
//     case 'Clouds':
//       return <CloudSnow className='weather-icon' />;
//     default:
//       return null;
//   }