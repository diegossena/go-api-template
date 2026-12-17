import React from 'react'
import { useQueryClient } from '@tanstack/react-query'
import Login from 'components/Login'
import Backdrop from 'components/Backdrop'
import api from 'hooks/api'
import ErrorPage from './ErrorPage';
interface Props {
  children: React.ReactNode
}
const Auth: React.FC<Props> = ({ children }) => {
  const queryClient = useQueryClient()
  const {
    data: session,
    isLoading: session_loading,
    error: session_error,
  } = api.session.useGet()

  const statusCode: number = React.useMemo(() => (
    session_error?.response?.status ?? session_error?.status
  ), [session_error])

  React.useEffect(() => {
    if (statusCode === 401 || statusCode === 404) {
      queryClient.setQueryData(['session'], null)
    }
  }, [statusCode, queryClient])
  
  if (session_loading) {
    return <Backdrop />
  } else if (typeof statusCode === 'number' && statusCode >= 500) {
    return <ErrorPage />
  } else if (!session) {
    return <Login />
  }
  return <>{children}</>
}
export default Auth