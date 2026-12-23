import { profile } from '../utils/portfolioData'

const socials = [
  { label: 'GitHub', href: profile.github },
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'Email', href: `mailto:${profile.email}` },
]

const HeroSection = () => {
  const initials = profile.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <section
      id='hero'
      className='px-6 pt-28 pb-16 md:min-h-screen flex items-center bg-white text-black dark:bg-gray-900 dark:text-white'
    >
      <div className='max-w-6xl mx-auto w-full flex flex-col-reverse md:flex-row items-center justify-between gap-10'>
        {/* Left: text */}
        <div className='text-center md:text-left'>
          <p className='text-blue-600 dark:text-blue-400 font-medium'>
            Hi, my name is
          </p>
          <h1 className='text-4xl sm:text-5xl md:text-6xl font-bold mt-2'>
            {profile.name}
          </h1>
          <h2 className='text-xl sm:text-2xl md:text-3xl mt-2 text-gray-600 dark:text-gray-300'>
            {profile.role}
          </h2>
          <p className='mt-4 max-w-xl text-gray-600 dark:text-gray-400'>
            {profile.tagline}
          </p>

          <div className='mt-6 flex flex-wrap justify-center md:justify-start gap-3'>
            <a
              href={profile.resumeUrl}
              download
              className='px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition'
            >
              Download Resume
            </a>
            <a
              href='#contact'
              className='px-5 py-2 border border-blue-600 text-blue-600 dark:text-blue-400 rounded hover:bg-blue-600 hover:text-white dark:hover:text-white transition'
            >
              Contact Me
            </a>
          </div>

          <div className='mt-6 flex justify-center md:justify-start gap-5'>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target='_blank'
                rel='noreferrer'
                className='text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 underline-offset-4 hover:underline'
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Right: avatar */}
        <div className='shrink-0'>
          <div className='w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-5xl md:text-7xl font-bold shadow-lg'>
            {initials}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
