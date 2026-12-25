type Props = {
  message: string
  onRetry?: () => void
  onDismiss: () => void
}

const ErrorBanner = ({ message, onRetry, onDismiss }: Props) => {
  return (
    <div
      role='alert'
      className='mt-6 flex flex-wrap items-start gap-3 rounded-lg border border-red-300 bg-red-50 p-4 text-red-800'
    >
      <span aria-hidden='true' className='text-xl leading-none'>
        ⚠️
      </span>
      <p className='min-w-0 flex-1 break-words'>{message}</p>
      <div className='flex items-center gap-2'>
        {onRetry && (
          <button
            onClick={onRetry}
            className='rounded border border-red-400 px-3 py-1 text-sm font-medium hover:bg-red-100 transition'
          >
            Retry
          </button>
        )}
        <button
          onClick={onDismiss}
          aria-label='Dismiss error'
          className='rounded px-2 py-1 text-lg leading-none hover:bg-red-100 transition'
        >
          ✕
        </button>
      </div>
    </div>
  )
}

export default ErrorBanner
