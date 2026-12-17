import React from 'react'
const MdOutlineTitle: React.FC<React.SVGProps<SVGSVGElement>> = props => (
  <svg
    stroke="currentColor"
    fill="currentColor"
    strokeWidth="0"
    viewBox="0 0 24 24"
    width="1em" height="1em"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path fill="none" d="M0 0h24v24H0z" />
    <path d="M5 4v3h5.5v12h3V7H19V4z" />
  </svg>
)
export default MdOutlineTitle
