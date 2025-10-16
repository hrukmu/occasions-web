interface BreadcrumbConfig {
  path: string
  breadcrumb: string | React.ComponentType<{ match: { pathname: string; params: Record<string, string> } }>
}

// Function to match path patterns with actual pathname
export function matchPath(pathname: string, pattern: string): { isMatch: boolean; params: Record<string, string> } {
  const patternParts = pattern.split('/')
  const pathnameParts = pathname.split('/')

  if (patternParts.length !== pathnameParts.length) {
    return { isMatch: false, params: {} }
  }

  const params: Record<string, string> = {}

  for (let i = 0; i < patternParts.length; i++) {
    const patternPart = patternParts[i]
    const pathnamePart = pathnameParts[i]

    if (patternPart.startsWith(':')) {
      // This is a parameter
      const paramName = patternPart.slice(1)
      params[paramName] = pathnamePart
    } else if (patternPart !== pathnamePart) {
      // This part doesn't match
      return { isMatch: false, params: {} }
    }
  }

  return { isMatch: true, params }
}

// Function to generate breadcrumbs from current pathname
export function generateBreadcrumbs(
  pathname: string,
  routeBreadCrumbList: BreadcrumbConfig[]
): Array<{ path: string; breadcrumb: string | React.ReactNode; isLast: boolean }> {
  const pathSegments = pathname.split('/').filter(Boolean)
  const breadcrumbs: Array<{ path: string; breadcrumb: string | React.ReactNode; isLast: boolean }> = []

  // Build cumulative paths
  for (let i = 0; i <= pathSegments.length; i++) {
    const currentPath = '/' + pathSegments.slice(0, i).join('/')

    // Find matching breadcrumb config
    const matchingConfig = routeBreadCrumbList.find((config) => {
      const { isMatch } = matchPath(currentPath, config.path)
      return isMatch
    })

    if (matchingConfig) {
      const { params } = matchPath(currentPath, matchingConfig.path)

      let breadcrumbContent: string | React.ReactNode

      if (typeof matchingConfig.breadcrumb === 'string') {
        breadcrumbContent = matchingConfig.breadcrumb
      } else {
        // It's a component
        const BreadcrumbComponent = matchingConfig.breadcrumb
        breadcrumbContent = <BreadcrumbComponent match={{ pathname: currentPath, params }} />
      }

      breadcrumbs.push({
        path: currentPath,
        breadcrumb: breadcrumbContent,
        isLast: i === pathSegments.length,
      })
    }
  }

  return breadcrumbs
}
