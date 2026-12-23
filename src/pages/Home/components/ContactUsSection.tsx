import { useEffect, useState } from 'react'
import { profile } from '../utils/portfolioData'

type FormValues = { name: string; email: string; message: string }
type Errors = Partial<FormValues>

const emptyForm: FormValues = { name: '', email: '', message: '' }

const validate = (v: FormValues): Errors => {
  const errors: Errors = {}
  if (v.name.trim().length < 2)
    errors.name = 'Name must be at least 2 characters'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email))
    errors.email = 'Enter a valid email address'
  if (v.message.trim().length < 10)
    errors.message = 'Message must be at least 10 characters'
  return errors
}

const ContactUsSection = () => {
  const [open, setOpen] = useState(false)
  const [values, setValues] = useState<FormValues>(emptyForm)
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const closeModal = () => {
    setOpen(false)
    setValues(emptyForm)
    setErrors({})
    setSent(false)
  }

  // Escape se band ho, aur modal khula ho to background scroll band
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeModal()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length === 0) setSent(true)
  }

  const inputClass =
    'w-full mt-1 px-3 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500'

  return (
    <section
      id='contact'
      className='scroll-mt-16 px-6 py-16 bg-gray-50 text-black dark:bg-gray-800 dark:text-white'
    >
      <div className='max-w-3xl mx-auto text-center'>
        <h2 className='text-3xl md:text-4xl font-bold'>Contact</h2>
        <div className='mt-2 mx-auto w-16 h-1 bg-blue-600 rounded' />
        <p className='mt-6 text-gray-600 dark:text-gray-300'>
          Have a project or opportunity in mind? Send me a message.
        </p>

        <button
          onClick={() => setOpen(true)}
          className='mt-6 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition'
        >
          Send a Message
        </button>

        <div className='mt-6 flex justify-center gap-5 text-gray-600 dark:text-gray-400'>
          <a
            href={`mailto:${profile.email}`}
            className='hover:text-blue-600 dark:hover:text-blue-400'
          >
            {profile.email}
          </a>
        </div>
      </div>

      {open && (
        <div
          className='fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60'
          onClick={closeModal}
        >
          <div
            role='dialog'
            aria-modal='true'
            className='w-full max-w-md max-h-[90vh] overflow-y-auto p-6 rounded-lg bg-white dark:bg-gray-900 text-black dark:text-white shadow-xl text-left'
            onClick={(e) => e.stopPropagation()}
          >
            <div className='flex items-center justify-between'>
              <h3 className='text-xl font-semibold'>
                {sent ? 'Message sent' : 'Send a Message'}
              </h3>
              <button
                onClick={closeModal}
                aria-label='Close'
                className='text-2xl leading-none'
              >
                ✕
              </button>
            </div>

            {sent ? (
              <div className='mt-4'>
                <p className='text-gray-600 dark:text-gray-300'>
                  Thanks, {values.name}! I will get back to you soon.
                </p>
                <button
                  onClick={closeModal}
                  className='mt-6 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded'
                >
                  Close
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className='mt-4 space-y-4'
              >
                <div>
                  <label htmlFor='name' className='text-sm font-medium'>
                    Name
                  </label>
                  <input
                    id='name'
                    name='name'
                    value={values.name}
                    onChange={handleChange}
                    className={inputClass}
                  />
                  {errors.name && (
                    <p className='mt-1 text-sm text-red-500'>{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor='email' className='text-sm font-medium'>
                    Email
                  </label>
                  <input
                    id='email'
                    name='email'
                    type='email'
                    value={values.email}
                    onChange={handleChange}
                    className={inputClass}
                  />
                  {errors.email && (
                    <p className='mt-1 text-sm text-red-500'>{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor='message' className='text-sm font-medium'>
                    Message
                  </label>
                  <textarea
                    id='message'
                    name='message'
                    rows={4}
                    value={values.message}
                    onChange={handleChange}
                    className={inputClass}
                  />
                  {errors.message && (
                    <p className='mt-1 text-sm text-red-500'>
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type='submit'
                  className='w-full px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition'
                >
                  Send
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  )
}

export default ContactUsSection
