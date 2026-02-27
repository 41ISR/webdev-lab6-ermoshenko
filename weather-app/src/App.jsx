import React, { useState } from 'react';
import { fetchWeather } from './services/weatherAPI';
import './styles/global.css';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');

  const handleSearch = async () => {
    try {
      const data = await fetchWeather(city);
      setWeather(data);
      setError('');
    } catch (err) {
      setError(err.message);
      setWeather(null);
    }
  };

  return (
    <div className="app-container">
      <h1>Погода в России</h1>
      <div>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Введите город"
        />
        <button onClick={handleSearch}>Поиск</button>
      </div>
      {error && <p>{error}</p>}
      {weather && (
        <div className="weather-card">
          <h2>{weather.name}</h2>
          <p>{weather.weather[0].description}</p>
          <p>Температура: {Math.round(weather.main.temp)}°C</p>
          <p>Ощущается как: {Math.round(weather.main.feels_like)}°C</p>
          <p>Влажность: {weather.main.humidity}%</p>
          <p>Ветер: {Math.round(weather.wind.speed)} м/с</p>
        </div>
      )}
    </div>
  );
}

export default App;