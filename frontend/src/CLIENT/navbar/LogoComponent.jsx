import React from 'react'
import './logo.css'

const LogoComponent = ({ text = 'ReadHub', width = 50, height = 50 }) => {
  return (
    <div className='logo-container'>
      <svg
        className='animated-logo'
        viewBox='0 0 100 100'
        width={width}
        height={height}
        xmlns='http://www.w3.org/2000/svg'
      >
        {/* Background circle */}
        <circle cx='50' cy='50' r='48' fill='none' stroke='url(#gradient)' strokeWidth='2' />

        {/* Left page */}
        <path
          d='M 35 30 Q 35 40 35 60 Q 35 70 45 70 L 45 30 Z'
          fill='#60a5fa'
          className='book-page left-page'
        />

        {/* Right page */}
        <path
          d='M 55 30 L 55 70 Q 65 70 65 60 Q 65 40 65 30 Z'
          fill='#3b82f6'
          className='book-page right-page'
        />

        {/* Center spine */}
        <line x1='50' y1='30' x2='50' y2='70' stroke='#1a3a52' strokeWidth='1.5' />

        {/* Decorative dots - left page */}
        <circle cx='38' cy='40' r='2' fill='var(--white)' className='dot dot-1' />
        <circle cx='38' cy='50' r='2' fill='var(--white)' className='dot dot-2' />
        <circle cx='38' cy='60' r='2' fill='var(--white)' className='dot dot-3' />

        {/* Decorative dots - right page */}
        <circle cx='62' cy='40' r='2' fill='var(--white)' className='dot dot-4' />
        <circle cx='62' cy='50' r='2' fill='var(--white)' className='dot dot-5' />
        <circle cx='62' cy='60' r='2' fill='var(--white)' className='dot dot-6' />

        {/* Star accent */}
        <g className='star'>
          <path
            d='M 50 20 L 53 28 L 61 28 L 55 33 L 57 41 L 50 36 L 43 41 L 45 33 L 39 28 L 47 28 Z'
            fill='url(#starGradient)'
          />
        </g>

        {/* Gradient definitions */}
        <defs>
          <linearGradient id='gradient' x1='0%' y1='0%' x2='100%' y2='100%'>
            <stop offset='0%' style={{ stopColor: '#2563eb', stopOpacity: 1 }} />
            <stop offset='100%' style={{ stopColor: '#7c3aed', stopOpacity: 1 }} />
          </linearGradient>
          <linearGradient id='starGradient' x1='0%' y1='0%' x2='100%' y2='100%'>
            <stop offset='0%' style={{ stopColor: '#f59e0b', stopOpacity: 1 }} />
            <stop offset='100%' style={{ stopColor: '#ec4899', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
      </svg>

      {/* Text label (customizable) */}
      <span className='logo-text'>{text}</span>
    </div>
  )
}

export default LogoComponent
