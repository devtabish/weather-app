import { conditionStyles } from '../utils/conditionStyles'
import type { WeatherData } from '../utils/weatherTypes'

type Props = {
  weather: WeatherData
}

const WeatherCard = ({ weather }: Props) => {
  const style = conditionStyles[weather.condition]

  const details = [
    { label: 'Feels like', value: `${weather.feelsLike}°C` },
    { label: 'Humidity', value: `${weather.humidity}%` },
    { label: 'Wind speed', value: `${weather.windKmh} km/h` },
  ]

  return (
    <article
      className='mt-6 rounded-xl p-6 text-white shadow-md'
      style={{
        backgroundImage: `linear-gradient(135deg, ${style.from}, ${style.to})`,
      }}
    >
      <h2 className='text-2xl font-bold break-words'>
        {weather.city}
        {weather.country && (
          <span className='opacity-80'>, {weather.country}</span>
        )}
      </h2>

      <div className='mt-4 flex items-center gap-4'>
        <span
          className='text-7xl leading-none'
          role='img'
          aria-label={style.label}
        >
          {style.emoji}
        </span>
        <div>
          <p className='text-6xl font-bold'>{weather.temp}°C</p>
          <p className='mt-1 text-lg capitalize opacity-90'>
            {weather.description}
          </p>
        </div>
      </div>

      <dl className='mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3'>
        {details.map((d) => (
          <div key={d.label} className='rounded-lg bg-black/25 p-4 text-center'>
            <dt className='text-sm opacity-80'>{d.label}</dt>
            <dd className='mt-1 text-xl font-semibold'>{d.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  )
}

export default WeatherCard
