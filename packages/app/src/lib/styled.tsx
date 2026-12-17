import React from 'react'
interface StyledOwnProps<E extends React.ElementType> {
  as?: E
  children?: React.ReactNode
  ref?: React.ComponentPropsWithRef<E>['ref']
}
type StyledProps<E extends React.ElementType, P = {}> = P & StyledOwnProps<E>
  & React.ComponentPropsWithoutRef<E>
function styled<E extends React.ElementType, P = {}>(element: E, initialClassName: string) {
  return <EE extends React.ElementType = E>(props: StyledProps<EE, P>) => {
    const { as, children, ...others } = props
    const Component: any = props.as ?? element
    const className = React.useMemo(() => (
      initialClassName
      + (props.className ? ' ' + props.className : '')
    ), [props.className])
    return <Component {...others} className={className}>{children}</Component>
  }
}
export default styled
