import { projects } from '../utils/portfolioData'

const ProjectSection = () => {
  return (
    <section
      id='projects'
      className='scroll-mt-16 px-6 py-16 bg-white text-black dark:bg-gray-900 dark:text-white'
    >
      <div className='max-w-6xl mx-auto'>
        <h2 className='text-3xl md:text-4xl font-bold text-center'>Projects</h2>
        <div className='mt-2 mx-auto w-16 h-1 bg-blue-600 rounded' />

        <div className='mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
          {projects.map((p) => (
            <div
              key={p.title}
              className='flex flex-col p-5 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 hover:-translate-y-1 hover:shadow-lg transition'
            >
              <h3 className='text-xl font-semibold'>{p.title}</h3>
              <p className='mt-2 text-gray-600 dark:text-gray-300 flex-1'>
                {p.description}
              </p>

              <div className='mt-4 flex flex-wrap gap-2'>
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className='px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-200'
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className='mt-5 flex gap-3'>
                <a
                  target='_blank'
                  rel='noreferrer'
                  className='px-4 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded transition'
                >
                  Live Demo
                </a>
                <a
                  href={p.githubUrl}
                  target='_blank'
                  rel='noreferrer'
                  className='px-4 py-2 text-sm border border-blue-600 text-blue-600 dark:text-blue-400 rounded hover:bg-blue-600 hover:text-white dark:hover:text-white transition'
                >
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectSection
