export const formatPhoneNumberForUseInForm = (value?: string | null) => {
  if (value === '+' || value === '+1' || value === '' || value === undefined || value === null) {
    return null
  }

  return `+${value?.replace(/\D/g, '')}`
}
