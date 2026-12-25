import { useState } from 'react'
import type { FormEvent } from 'react'

type Props = {
  loading: boolean
  onSearch: (city: string) => void
}

const SearchForm = ({ loading, onSearch }: Props) => {
  const [city, setCity] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    onSearch(city)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className='flex gap-2'>
      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder='Search a city, e.g. Lahore'
        aria-label='City name'
        autoFocus
        className='flex-1 min-w-0 px-3 py-2 rounded border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500'
      />
      <button
        type='submit'
        disabled={loading}
        className='px-5 py-2 bg-sky-700 hover:bg-sky-800 text-white rounded transition disabled:opacity-60 disabled:cursor-not-allowed'
      >
        {loading ? 'Searching...' : 'Search'}
      </button>
    </form>
  )
}

export default SearchForm
