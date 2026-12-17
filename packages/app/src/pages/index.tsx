import React from 'react'
import api from 'hooks/api'

const MainPage: React.FC = () => {
  React.useEffect(() => {
    api.users.list()
  }, [])
  return <>Hello World</>
}
export default MainPage