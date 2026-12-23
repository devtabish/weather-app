import { useState } from 'react'
import { fetchWeather, WeatherError } from './utils/weatherApi'

const Home = () => {
  const [output, setOutput] = useState('Click a button')

  const run = async (city: string) => {
    setOutput('Loading...')
    try {
      const data = await fetchWeather(city)
      setOutput(JSON.stringify(data, null, 2))
    } catch (err) {
      setOutput(
        err instanceof WeatherError
          ? `ERROR (${err.kind}): ${err.message}`
          : 'Unexpected error',
      )
    }
  }

  return (
    <section className='max-w-3xl mx-auto px-4 py-10'>
      <h2 className='text-2xl font-bold mb-4'>API test</h2>
      <div className='flex flex-wrap gap-2'>
        <button
          onClick={() => run('Rawalpindi')}
          className='px-3 py-2 bg-sky-700 text-white rounded'
        >
          Rawalpindi
        </button>
        <button
          onClick={() => run('asdfghjkl')}
          className='px-3 py-2 border rounded'
        >
          Invalid city
        </button>
        <button onClick={() => run('   ')} className='px-3 py-2 border rounded'>
          Empty
        </button>
      </div>
      <pre className='mt-4 p-4 bg-white rounded border text-sm whitespace-pre-wrap break-words'>
        {output}
      </pre>
    </section>
  )
}

export default Home
