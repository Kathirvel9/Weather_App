
import { useEffect, useState } from "react";
import "./App.css";
import Sun from "./images/sun.png";
import Cloud from "./images/cloud.jpg";
import Humidiy from "./images/Humidiy.jpg";
import Wind from "./images/Wind1.jpg";

function Weatherdetaills({icon,temp,city,country,lat,log,humidity,wind}){
  return(
    <>
<div class="image">
  <img src={icon} width="100px" height="100px" alt=""></img>
</div>
<div class="temp">{temp} C</div>
<div class="location">{city}</div>
<div class="country">{country}</div>
<div class="card">  
  <div>
    <span classname="lat">Lattitude</span>
    <span>{lat}</span>
  </div>
  <div>
    <span classname="log">Logtitude</span>
    <span>{log}</span>
  </div>
</div>
<div class="data-container">
  <div class="element">
    <img src={Humidiy} alt="" classnName="icon"  width="75px" height="75px"></img>
    <div className="data">
      <div className="humidity-percent">{humidity}%</div>
      <div className="text">Humidity</div>
    </div>
  </div>
  <div class="element">
    <img src={Wind} alt="wind" classnName="icon"  width="75px" height="75px"></img>
    <div className="data">
      <div className="wind-percent">{wind}KM/H</div>
      <div className="text">Wind speed</div>
    </div>
  </div>
</div>
</>
  );
}

function App() {
  let API_key="6dcbd554cf9f6a6d2d6c6289b1c274b9";
  const[text,settext]=useState("chennai")
  const[icon,seticon]=useState(Sun);
  const[temp,setTemp]=useState(0);
  const[city,setcity]=useState("");
  const[country,setcountry]=useState("");
  const[lat,setlat]=useState(0);
  const[log,setlog]=useState(0);
  const[humidity,sethumidity]=useState(0);
  const[wind,setwind]=useState(0);
  const[cityNotFound,setcityNotFound]=useState(false);
  const[loading,setloading]=useState(false);

  const weathericonmap={
    "o1d":Cloud,
    "01n":Cloud,
    "02d":Sun,
    "02n":Sun,
    "03d":Sun,
    "03n":Sun,
    "04d":Cloud,
    "04n":Cloud,
    "09d":Sun,
    "09n":Sun,
    "10d":Sun,
    "10n":Cloud,
    "13d":Sun,
    "13n":Sun

  };
  const search= async () => {
    setloading(true);
    setcityNotFound(true);

    let Url=`https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${API_key}&units=Metric`;
    try{   

      let res=await fetch(Url);
      let data=await res. json();
    
      if(data.code==="404 Found"){
        console.error("city not found");
        setcityNotFound(true);
        setloading(true);
        return;
      }
      sethumidity(data.main.humidity);
      setwind(data.wind.speed);
      setTemp(Math.floor(data.main.temp));
      setcity(data.name);
      setcountry(data.sys.country);
      setlat(data.coord.lat);
      setlog(data.coord.lon);
      const weathericoncode=data.weather[0].icon;
      seticon(weathericonmap[weathericoncode]||Sun);
      setcityNotFound(false);

    }
  catch(error){
console.log("error message",error.message);

    }
    finally{
      setloading(false);
      setcityNotFound(false);

    }
    };
    const handlecity=(e)=>{
settext(e.target.value);
    };
    const handledown=(e)=>{
if(e.key==="Enter"){
  search();
}
    }
    useEffect(function(){
      search();
    })
  
  return (
    <>
    <div className="container">
<div className="input-container">
<input type="text" className="city-input" placeholder="search city" onChange={handlecity} value={text} onKeyDown={handledown}></input>

<div className="search-icon">
<img src="search.png" width="25px" height="25px" onClick={()=>{
  search()
}}></img>
</div>
</div>
{!loading && !cityNotFound && <Weatherdetaills icon={icon} temp={temp} city={city} country={country} lat={lat} log={log} humidity={humidity} wind={wind}></Weatherdetaills>}
{loading && <div className="loading-message">Loading......</div>}
{cityNotFound &&<div className="city-not-found">City-Not-Found</div>}
<p  className="copy-right">Designed by<span>Kathirvel</span></p>
</div>
</>
    
  );
}

export default App;      
