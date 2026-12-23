export const MAX_LENGTH = 100

export const sanitizeText = (raw: string): string =>
  raw
    .replace(/<[^>]*>/g, '') // HTML tags hata do
    .replace(/[<>]/g, '') // bacha hua < ya > hata do
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u001F\u007F]/g, ' ') // hidden control characters
    .replace(/\s+/g, ' ') // kai spaces ko ek space
    .trim()

export const validateTask = (
  raw: string,
  existingTexts: string[],
): { value: string; error: string | null } => {
  const value = sanitizeText(raw)

  if (!value) return { value, error: 'Task cannot be empty' }
  if (value.length > MAX_LENGTH)
    return { value, error: `Task must be ${MAX_LENGTH} characters or less` }
  if (existingTexts.some((t) => t.toLowerCase() === value.toLowerCase()))
    return { value, error: 'This task already exists' }

  return { value, error: null }
}
