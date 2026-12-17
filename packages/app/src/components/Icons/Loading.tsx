import React from 'react'
export const Loading = (props: React.SVGAttributes<SVGElement>) => (
  <svg viewBox="22 22 44 44" width="1em" height="1em" {...props}>
    <circle className="animate-loading " cx="44" cy="44" r="20.2" fill="none" stroke="currentColor" strokeWidth="3.6" />
  </svg>
)
