import React from 'react'
import * as I from 'components/Icons'
import Fade from './Fade'
const Backdrop: React.FC = () => (
  <Fade>
    <I.Loading className="m-auto" color="#fff" fontSize="64px" />
  </Fade>
)
export default Backdrop
