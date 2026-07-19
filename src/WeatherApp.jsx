
import { useState } from "react";
import Searchbox from "./Searchbox";
import WeatherInfo from "./InfoBox";

export default function WeatherApp(){
    const [weather , setWeather]=useState(null);

    return(
        <div>
            <h2 style={{color:"black"}}>Weather App By Nikit</h2>
            <Searchbox setWeather={setWeather}/>
            <WeatherInfo weather={weather}/>
        </div>
    )
}