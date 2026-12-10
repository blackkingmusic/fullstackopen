import { useEffect, useState } from 'react'
import axios from 'axios'

const apiKey = import.meta.env.VITE_WEATHER_KEY

const Weather = ({ city }) => {
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!apiKey) {
      return
    }

    setWeather(null)
    setError(null)

    axios
      .get('https://api.openweathermap.org/data/2.5/weather', {
        params: { q: city, appid: apiKey, units: 'metric' },
      })
      .then((response) => setWeather(response.data))
      .catch(() => setError('Could not fetch the weather'))
  }, [city])

  if (!apiKey) {
    return <p>Weather: set VITE_WEATHER_KEY in a .env file to show it</p>
  }

  if (error) {
    return <p>{error}</p>
  }

  if (!weather) {
    return <p>Loading weather...</p>
  }

  return (
    <div>
      <h3>Weather in {city}</h3>
      <p>temperature {weather.main.temp} °C</p>
      <img
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        alt={weather.weather[0].description}
      />
      <p>wind {weather.wind.speed} m/s</p>
    </div>
  )
}

export default Weather
