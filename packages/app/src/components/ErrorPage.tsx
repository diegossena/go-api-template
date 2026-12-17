import React from 'react'
import * as I from 'components/Icons'
const ErrorPage: React.FC = () => (
  <div className="h-full bg-error-main flex flex-col items-center justify-center text-white text-center text-4xl gap-2">
    <I.FiAlertCircle
      color="white"
      fontSize="10rem"
    />
    Ocorreu um erro, contate o administrador
  </div>
)
export default ErrorPage
