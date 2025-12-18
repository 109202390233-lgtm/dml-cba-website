import React from 'react'
import clsx from 'clsx'

export function Button({ className = '', size = 'md', children, ...props }) {
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-5 py-3 text-lg',
  }

  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center rounded-xl font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500',
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
