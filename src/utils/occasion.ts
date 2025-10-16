import { OccasionAttendanceStatus, Occasion, OccasionSection } from '@/types/occasion'

// Helper function to get chip color based on attendance status
export const getOccasionStatusColor = (
  status: OccasionAttendanceStatus
): 'primary' | 'success' | 'error' | 'warning' | 'info' => {
  switch (status) {
    case OccasionAttendanceStatus.Going:
      return 'success'
    case OccasionAttendanceStatus.Maybe:
      return 'warning'
    case OccasionAttendanceStatus.NotGoing:
      return 'error'
    case OccasionAttendanceStatus.Invited:
    default:
      return 'primary'
  }
}

// Helper function to format time from datetime string
export const formatOccasionTime = (dateTime: string): string => {
  const date = new Date(dateTime)
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
}

// Helper function to format address from occasion address fields
export const formatOccasionAddress = (occasion: Occasion): string => {
  // If legacy location field is provided and no address fields, use it
  if (occasion.location && !occasion.addressCity && !occasion.addressState) {
    return occasion.location
  }

  // Build address from components
  const parts: string[] = []

  // Add name if present (e.g., venue name)
  if (occasion.addressName) {
    parts.push(occasion.addressName)
  }

  // Add street address
  if (occasion.addressStreetOne) {
    parts.push(occasion.addressStreetOne)
  }

  // Add street address line 2
  if (occasion.addressStreetTwo) {
    parts.push(occasion.addressStreetTwo)
  }

  // Build city/state/zip line
  const cityStateZip: string[] = []
  if (occasion.addressCity) {
    cityStateZip.push(occasion.addressCity)
  }
  if (occasion.addressState) {
    cityStateZip.push(occasion.addressState)
  }
  if (occasion.addressZip) {
    cityStateZip.push(occasion.addressZip)
  }

  if (cityStateZip.length > 0) {
    // Format as "City, State Zip"
    const cityState = cityStateZip.slice(0, 2).join(', ')
    const zip = cityStateZip.length > 2 ? ` ${cityStateZip[2]}` : ''
    parts.push(cityState + zip)
  }

  // Add country if present
  if (occasion.addressCountry) {
    parts.push(occasion.addressCountry)
  }

  // If we have parts, join them with commas, otherwise fallback to location or empty
  return parts.length > 0 ? parts.join(', ') : occasion.location || ''
}

// Helper function to group occasions by date
export const turnOccasionsIntoSections = (occasions: Occasion[]): OccasionSection[] => {
  const sections: { [key: string]: { date: string; weekday: string; occasions: Occasion[] } } = {}

  occasions.forEach((occasion) => {
    const date = new Date(occasion.startTime)
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    let dateLabel: string
    const weekday = date.toLocaleDateString('en-US', { weekday: 'long' })

    // Check if it's today
    if (date.toDateString() === today.toDateString()) {
      dateLabel = 'Today'
    }
    // Check if it's tomorrow
    else if (date.toDateString() === tomorrow.toDateString()) {
      dateLabel = 'Tomorrow'
    }
    // Otherwise format as "MMM DD"
    else {
      dateLabel = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }

    const key = date.toDateString()

    if (!sections[key]) {
      sections[key] = {
        date: dateLabel,
        weekday,
        occasions: [],
      }
    }

    sections[key].occasions.push(occasion)
  })

  // Sort sections by date
  return Object.values(sections).sort((a, b) => {
    const dateA = new Date(a.occasions[0].startTime)
    const dateB = new Date(b.occasions[0].startTime)
    return dateA.getTime() - dateB.getTime()
  })
}
