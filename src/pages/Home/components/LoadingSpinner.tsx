const LoadingSpinner = () => (
  <div
    role='status'
    aria-live='polite'
    className='mt-10 flex flex-col items-center gap-3 text-gray-600'
  >
    <div className='h-10 w-10 animate-spin rounded-full border-4 border-sky-200 border-t-sky-700' />
    <p>Fetching weather...</p>
  </div>
)

export default LoadingSpinner
