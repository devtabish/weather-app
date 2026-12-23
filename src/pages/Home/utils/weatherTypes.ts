export type ConditionKey =
  | 'clear'
  | 'clouds'
  | 'rain'
  | 'mist'
  | 'snow'
  | 'other'

export type WeatherData = {
  city: string
  country: string
  temp: number
  feelsLike: number
  humidity: number
  windKmh: number
  description: string
  icon: string
  condition: ConditionKey
}

export type WeatherErrorKind =
  | 'empty'
  | 'missing-key'
  | 'not-found'
  | 'bad-key'
  | 'rate-limit'
  | 'network'
  | 'server'
