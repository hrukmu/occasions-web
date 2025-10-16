import NextLink, { LinkProps as NextLinkProps } from 'next/link'
import React from 'react'

export const ChipLink = React.forwardRef<HTMLAnchorElement, NextLinkProps & React.AnchorHTMLAttributes<HTMLAnchorElement>>(
  function ChipLink(props, ref) {
    const { href, ...other } = props
    return <NextLink ref={ref} href={href} {...other} />
  }
)
