const DEFAULT_LATITUDE = 12.9716;
const DEFAULT_LONGITUDE = 77.5946;

//leter to be done
//also add geolocation support so weather tracks the user’s farm location.
//instead of using a static location, we can use the Geolocation API to get the user's current location and fetch weather data for that location. Here's how you can modify the `getWeather` function to include geolocation support:

const WEATHER_CODE_MAP: Record<number, string> = {
  0: 'Clear',
  1: 'Mainly Clear',
  2: 'Partly Cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Depositing Rime Fog',
  51: 'Light Drizzle',
  53: 'Moderate Drizzle',
  55: 'Dense Drizzle',
  56: 'Freezing Drizzle',
  57: 'Freezing Drizzle',
  61: 'Slight Rain',
  63: 'Moderate Rain',
  65: 'Heavy Rain',
  66: 'Freezing Rain',
  67: 'Heavy Freezing Rain',
  71: 'Slight Snow',
  73: 'Moderate Snow',
  75: 'Heavy Snow',
  77: 'Snow Grains',
  80: 'Rain Showers',
  81: 'Heavy Rain Showers',
  82: 'Violent Rain Showers',
  85: 'Snow Showers',
  86: 'Heavy Snow Showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with Hail',
  99: 'Thunderstorm with Hail',
};

function getConditionText(code: number) {
  return WEATHER_CODE_MAP[code] ?? 'Clear';
}

export async function getWeather() {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${DEFAULT_LATITUDE}&longitude=${DEFAULT_LONGITUDE}&current_weather=true&hourly=relativehumidity_2m&windspeed_unit=kmh&timezone=auto`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Weather request failed with status ${response.status}`);
  }

  const data = await response.json();
  const current = data.current_weather;

  if (!current) {
    throw new Error('Weather service returned invalid data');
  }

  let humidity = 0;
  if (data.hourly?.time && Array.isArray(data.hourly.time)) {
    const humidityIndex = data.hourly.time.indexOf(current.time);
    if (humidityIndex >= 0) {
      humidity = Number(data.hourly.relativehumidity_2m?.[humidityIndex] ?? 0);
    }
  }

  return {
    temperature: Math.round(current.temperature),
    condition: getConditionText(Number(current.weathercode)),
    humidity: humidity || 0,
    windSpeed: Math.round(current.windspeed),
  };
}

