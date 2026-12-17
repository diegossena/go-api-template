import React from 'react'
import * as S from './styles'
import { createPortal } from 'react-dom'
interface Props extends React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  close?: () => void
}
const Fade: React.FC<Props> = props => {
  const {
    close: fade_close,
    ...otherProps
  } = props
  const onMouseDown = fade_close
    ? React.useCallback((event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
      if (event.target === event.currentTarget) {
        fade_close()
      }
    }, [fade_close])
    : undefined
  // render
  return createPortal(
    <S.Fade onMouseDown={onMouseDown} {...otherProps}>{props.children}</S.Fade>,
    document.body
  )
}
export default Fade
