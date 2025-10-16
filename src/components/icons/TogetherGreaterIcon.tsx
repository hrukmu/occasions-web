'use client'

import { useId } from 'react'
import { SvgIcon, SvgIconProps } from '@mui/material'

export function TogetherGreaterIcon(props: SvgIconProps) {
  const gradientId = useId()
  const sumStrokeId = `${gradientId}-sum`
  const arrowStrokeId = `${gradientId}-arrow`
  const accentStrokeId = `${gradientId}-accent`

  return (
    <SvgIcon viewBox='0 0 96 96' {...props}>
      <defs>
        <linearGradient id={sumStrokeId} x1='26' y1='18' x2='68' y2='78' gradientUnits='userSpaceOnUse'>
          <stop offset='0' stopColor='#7C3AED' />
          <stop offset='1' stopColor='#EC4899' />
        </linearGradient>
        <linearGradient id={arrowStrokeId} x1='22' y1='36' x2='46' y2='60' gradientUnits='userSpaceOnUse'>
          <stop offset='0' stopColor='#34D399' />
          <stop offset='1' stopColor='#60A5FA' />
        </linearGradient>
        <linearGradient id={accentStrokeId} x1='36' y1='30' x2='56' y2='66' gradientUnits='userSpaceOnUse'>
          <stop offset='0' stopColor='#F59E0B' />
          <stop offset='1' stopColor='#F97316' />
        </linearGradient>
      </defs>

      <path
        d='M64 18H34c-5.4 0-8 6.4-4.5 10.6L45.8 48 29.5 67.4C26 71.6 28.6 78 34 78h28'
        fill='none'
        stroke={`url(#${sumStrokeId})`}
        strokeWidth='7'
        strokeLinecap='round'
        strokeLinejoin='round'
      />

      <path d='M42 32c6 6 6 20 0 26' fill='none' stroke={`url(#${accentStrokeId})`} strokeWidth='4' strokeLinecap='round' />

      <path
        d='M46 36 29 48 46 60'
        fill='none'
        stroke={`url(#${arrowStrokeId})`}
        strokeWidth='7'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </SvgIcon>
  )
}
