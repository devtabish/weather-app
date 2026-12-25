import { useRef, useState } from 'react'
import ErrorBanner from './components/ErrorBanner'
import LoadingSpinner from './components/LoadingSpinner'
import SearchForm from './components/searchForm'
import WeatherCard from './components/WeatherCard'
import { fetchWeather, WeatherError } from './utils/weatherApi'
import type { WeatherData, WeatherErrorKind } from './utils/weatherTypes'

type SearchError = { kind: WeatherErrorKind | 'unknown'; message: string }

// Sirf wahi errors jin me dobara koshish karna samajhdari hai
// Sirf wahi errors jin me dobara koshish karna samajhdari hai
const isRetryable = (kind: SearchError['kind']) =>
  kind === 'network' ||
  kind === 'server' ||
  kind === 'rate-limit' ||
  kind === 'unknown'

const Home = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [error, setError] = useState<SearchError | null>(null)
  const [loading, setLoading] = useState(false)
  const requestId = useRef(0) // purana jawab naye jawab ko overwrite na kare
  const lastCity = useRef('')

  const handleSearch = async (city: string) => {
    lastCity.current = city
    const id = ++requestId.current
    setLoading(true)
    setError(null)

    try {
      const data = await fetchWeather(city)
      if (id !== requestId.current) return
      setWeather(data)
    } catch (err) {
      if (id !== requestId.current) return
      setWeather(null)
      setError(
        err instanceof WeatherError
          ? { kind: err.kind, message: err.message }
          : {
              kind: 'unknown',
              message: 'Something went wrong. Please try again',
            },
      )
    } finally {
      if (id === requestId.current) setLoading(false)
    }
  }

  return (
    <section className='max-w-3xl mx-auto px-4 py-10'>
      <SearchForm loading={loading} onSearch={handleSearch} />

      {loading && <LoadingSpinner />}

      {!loading && error && (
        <ErrorBanner
          message={error.message}
          onRetry={
            isRetryable(error.kind)
              ? () => handleSearch(lastCity.current)
              : undefined
          }
          onDismiss={() => setError(null)}
        />
      )}

      {!loading && weather && <WeatherCard weather={weather} />}

      {!loading && !weather && !error && (
        <p className='mt-10 text-center text-gray-500'>
          Search for a city to see its current weather.
        </p>
      )}
    </section>
  )
}

export default Home
