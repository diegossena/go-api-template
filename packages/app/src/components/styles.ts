import styled from 'lib/styled'

export type StyledColor =
  | 'inherit'
  | 'primary'
  | 'secondary'
  | 'error'
  | 'info'
  | 'success'
  | 'warning'
  | 'sei'
interface AlertProps {
  color: 'green' | 'red'
}
export const Alert = styled<'div', AlertProps>('div', 'alert')
export const AlertIcon = styled('div', 'text-lg shrink-0')

export interface BadgeProps {
  'data-variant'?: 'contained' | 'outlined'
  color?: StyledColor
}
export const Badge = styled<'div', BadgeProps>('div', 'badge')

interface ButtonProps {
  color?: StyledColor
  'data-variant'?: 'contained' | 'outlined' | 'text'
}
export const Button = styled<'button', ButtonProps>('button', 'button')
interface IconButtonProps {
  color?: StyledColor
}
export const IconButton = styled<'button', IconButtonProps>('button', 'icon-button')
export const Anchor = styled('a', 'anchor')

interface CardProps {
  'data-variant'?: 'outlined'
}
/**
 * ```tsx
 * <S.Card>
 *   <S.CardHeader>
 *     <S.CardTitle>{title}</S.CardTitle>
 *   </S.CardHeader>
 *   <S.CardContent>
 *     {children}
 *   </S.CardContent>
 * </S.Card>
 * ```
 */
export const Card = styled<'div', CardProps>('div', 'card')
export const CardHeader = styled('div', 'card-header')
export const CardTitle = styled('h2', 'card-title')
export const CardContent = styled('div', 'card-content')
export const CardFooter = styled('div', 'card-footer')
export const CardAction = styled('div', 'text-xs text-primary-main cursor-pointer hover-underline')

export const TextField = styled('div', 'text-field')
export const Label = styled('label', 'label')
export const Input = styled('input', 'input')
export const TdInput = styled('input', 'td-input')

export const Modal = styled<'div'>('div', 'modal')

/**
 * ```
 * Item
 * ├── ItemIcon
 * ├── ItemText
 * └── ItemActions
 * ```
 */
export const Item = styled('div', 'item')
export const ItemIcon = styled('i', 'item-icon')
export const ItemText = styled('h3', 'item-title')
export const ItemActions = styled('div', 'item-actions')

export const Table = styled('div', 'table-container')

export const Fade = styled('div', 'fade')
export const Hr = styled('hr', 'bg-divider h-px w-full bg-divider my-5')

export const Switch = styled('span', 'switch')
export const SwitchBase = styled('span', 'switch-base')
export const SwitchTrack = styled('span', 'switch-track')

export const DocxPage = styled('div', 'docx-page')