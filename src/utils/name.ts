export const getInitials = (name: string | null) => {
  if (!name) {
    return ''
  }

  const rgx = new RegExp('(\\p{L}{1})\\p{L}+', 'gu')
  // @ts-ignore
  const initials = [...name.matchAll(rgx)] || []
  const initialsStr = ((initials.shift()?.[1] || '') + (initials.pop()?.[1] || '')).toUpperCase()
  return initialsStr
}

export const getPreferredInitials = (firstName?: string, lastName?: string, preferredName?: string) => {
  const name = getName(firstName, lastName, preferredName)
  const initials = getInitials(name)
  return initials
}

export const getName = (
  firstName?: string | null,
  lastName?: string | null,
  preferredName?: string | null,
  title?: string | null
) => {
  if (!firstName && !lastName && !preferredName) {
    return ''
  }
  let name = `${firstName || ''} ${lastName || ''}`
  if (preferredName) {
    name = preferredName
  }
  if (title) {
    return `${title} ${name}`
  }
  return name
}
