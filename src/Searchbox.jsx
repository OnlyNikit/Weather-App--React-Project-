import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';
// import WeatherInfo from './InfoBox';
// import { get } from 'mongoose';

export default function Searchbox({ setWeather }) {

    let [city, setCity] = useState("");
    let [error, setError] = useState("");

    const GEO_URL = "https://api.openweathermap.org/geo/1.0/direct?";
    const API_KEY = import.meta.env.VITE_API_KEY;
    const WEATHER_API = "https://api.openweathermap.org/data/2.5/weather?";

    let getLatAndLon = async () => {
        if(!/^[a-zA-Z\s]+$/.test(city)) {
            throw new Error("Please enter a valid city name");
        }

        let response = await fetch(`${GEO_URL}q=${city}&appid=${API_KEY}`);
        let jsonResponse = await response.json();
        console.log(jsonResponse);

        if (jsonResponse.length === 0) {
            throw new Error("City Not Found");
        }
        return {

            latitude: jsonResponse[0].lat,
            longitude: jsonResponse[0].lon,
        };


    }
    let getWeatherInfo = async () => {

        let { latitude, longitude } = await getLatAndLon();
        let WeatherResponse = await fetch(`${WEATHER_API}lat=${latitude}&lon=${longitude}&units=metric&appid=${API_KEY}`);
        let WeatherJsonResponse = await WeatherResponse.json();
        console.log(WeatherJsonResponse);

        let result = {
            cityName: WeatherJsonResponse.name,
            temp: WeatherJsonResponse.main.temp,
            feels_like: WeatherJsonResponse.main.feels_like,
            humidity: WeatherJsonResponse.main.humidity,
            description: WeatherJsonResponse.weather[0].description,
            windSpeed: WeatherJsonResponse.wind.speed
        }
        setWeather(result);
    }


    let handleChange = (event) => {
        setCity(event.target.value)
    };

    let handleSubmit = async (event) => {
        event.preventDefault();
        try {
            setError("");
            await getWeatherInfo();
            setCity("");
        } catch (err) {
            setError(err.message);
        }
        setCity("");
    }

    return (
        <div className="searchbox">
            <h3 style={{ color: "black" }}>Search For Weather</h3>
            <form onSubmit={handleSubmit}>
                <TextField
                    id="filled-search"
                    label="Enter City Name"
                    type="search"
                    variant="filled"
                    value={city}
                    required
                    onChange={handleChange}
                />
                <br /> <br />

                <Button type="submit" variant="contained" color="success" >Search</Button>

            </form>
            {error && <p style={{ color: "red" }}>{error}</p>}



        </div>
    );
}
