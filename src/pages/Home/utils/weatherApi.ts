import type {
  ConditionKey,
  WeatherData,
  WeatherErrorKind,
} from './weatherTypes'

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY as string | undefined
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'
const MAX_CITY_LENGTH = 60

export class WeatherError extends Error {
  kind: WeatherErrorKind

  constructor(kind: WeatherErrorKind, message: string) {
    super(message)
    this.name = 'WeatherError'
    this.kind = kind
  }
}

type OpenWeatherResponse = {
  name?: string
  sys?: { country?: string }
  weather?: { main?: string; description?: string; icon?: string }[]
  main?: { temp?: number; feels_like?: number; humidity?: number }
  wind?: { speed?: number }
}

const sanitizeCity = (raw: string) =>
  raw.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim()

const toCondition = (main: string): ConditionKey => {
  switch (main.toLowerCase()) {
    case 'clear':
      return 'clear'
    case 'clouds':
      return 'clouds'
    case 'rain':
    case 'drizzle':
    case 'thunderstorm':
      return 'rain'
    case 'mist':
    case 'haze':
    case 'fog':
    case 'smoke':
    case 'dust':
      return 'mist'
    case 'snow':
      return 'snow'
    default:
      return 'other'
  }
}

const mapWeather = (data: OpenWeatherResponse): WeatherData => {
  const w = data.weather?.[0]
  if (
    !data.name ||
    !w ||
    typeof data.main?.temp !== 'number' ||
    typeof data.main.humidity !== 'number' ||
    typeof data.wind?.speed !== 'number'
  ) {
    throw new WeatherError(
      'server',
      'The weather service sent unexpected data. Please try again',
    )
  }

  return {
    city: data.name,
    country: data.sys?.country ?? '',
    temp: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like ?? data.main.temp),
    humidity: data.main.humidity,
    windKmh: Math.round(data.wind.speed * 3.6), // m/s se km/h
    description: w.description ?? '',
    icon: w.icon ?? '',
    condition: toCondition(w.main ?? ''),
  }
}

export const fetchWeather = async (rawCity: string): Promise<WeatherData> => {
  const city = sanitizeCity(rawCity)

  if (!city) throw new WeatherError('empty', 'Please enter a city name')
  if (city.length > MAX_CITY_LENGTH)
    throw new WeatherError(
      'empty',
      `City name must be ${MAX_CITY_LENGTH} characters or less`,
    )
  if (!API_KEY)
    throw new WeatherError(
      'missing-key',
      'API key is missing. Add VITE_WEATHER_API_KEY to your .env file',
    )

  const url = `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`

  let res: Response
  try {
    res = await fetch(url, { signal: AbortSignal.timeout(10000) })
  } catch {
    throw new WeatherError(
      'network',
      'Could not reach the weather service. Check your internet connection and try again',
    )
  }

  if (res.status === 404)
    throw new WeatherError(
      'not-found',
      `City "${city}" was not found. Check the spelling and try again`,
    )
  if (res.status === 401)
    throw new WeatherError(
      'bad-key',
      'The API key is invalid or not active yet',
    )
  if (res.status === 429)
    throw new WeatherError(
      'rate-limit',
      'Too many requests. Please wait a minute and try again',
    )
  if (!res.ok)
    throw new WeatherError(
      'server',
      'The weather service is having problems. Please try again later',
    )

  let data: OpenWeatherResponse
  try {
    data = (await res.json()) as OpenWeatherResponse
  } catch {
    throw new WeatherError(
      'server',
      'The weather service sent an unreadable response',
    )
  }

  return mapWeather(data)
}
