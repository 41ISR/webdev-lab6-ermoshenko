const API_KEY = 'f7a1a5c728b2af4d9c265e8f8089772c';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

export const fetchWeather = async (city) => {
  const response = await fetch(`${BASE_URL}?q=${city},ru&appid=${API_KEY}&units=metric&lang=ru`);
  if (!response.ok) throw new Error('Ошибка запроса');
  return await response.json();
};