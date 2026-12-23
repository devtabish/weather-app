import { aboutText, techStack } from '../utils/portfolioData'

const About = () => {
  return (
    <section
      id='about'
      className='scroll-mt-16 px-6 py-16 bg-gray-50 text-black dark:bg-gray-800 dark:text-white'
    >
      <div className='max-w-6xl mx-auto'>
        <h2 className='text-3xl md:text-4xl font-bold text-center'>About Me</h2>
        <div className='mt-2 mx-auto w-16 h-1 bg-blue-600 rounded' />

        {/* Bio */}
        <div className='mt-8 max-w-3xl mx-auto text-center space-y-4 text-gray-600 dark:text-gray-300'>
          {aboutText.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {/* Tech stack */}
        <h3 className='mt-12 text-2xl font-semibold text-center'>Tech Stack</h3>

        <div className='mt-6 grid gap-6 md:grid-cols-3'>
          {techStack.map((group) => (
            <div
              key={group.category}
              className='p-5 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700'
            >
              <h4 className='text-lg font-semibold text-blue-600 dark:text-blue-400'>
                {group.category}
              </h4>
              <div className='mt-3 flex flex-wrap gap-2'>
                {group.items.map((item) => (
                  <span
                    key={item}
                    className='px-3 py-1 text-sm rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-200'
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
