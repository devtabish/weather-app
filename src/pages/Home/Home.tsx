import { useRef, useState } from 'react'
import SearchForm from './components/searchForm'
import { fetchWeather, WeatherError } from './utils/weatherApi'
import type { WeatherData } from './utils/weatherTypes'

const Home = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const requestId = useRef(0) // purana jawab naye jawab ko overwrite na kare

  const handleSearch = async (city: string) => {
    const id = ++requestId.current
    setLoading(true)
    setError('')

    try {
      const data = await fetchWeather(city)
      if (id !== requestId.current) return
      setWeather(data)
    } catch (err) {
      if (id !== requestId.current) return
      setWeather(null)
      setError(
        err instanceof WeatherError
          ? err.message
          : 'Something went wrong. Please try again',
      )
    } finally {
      if (id === requestId.current) setLoading(false)
    }
  }

  return (
    <section className='max-w-3xl mx-auto px-4 py-10'>
      <SearchForm loading={loading} onSearch={handleSearch} />

      {/* Temporary: Step 6 me banner se badlega */}
      {error && <p className='mt-4 text-red-600'>{error}</p>}

      {/* Temporary: Step 4 me weather card se badlega */}
      {weather && (
        <pre className='mt-4 p-4 bg-white rounded border text-sm whitespace-pre-wrap break-words'>
          {JSON.stringify(weather, null, 2)}
        </pre>
      )}
    </section>
  )
}

export default Home
