import React, { createContext, useEffect, useState } from 'react'
import { getLocalStorage } from '../utils/LocalStorage'

export const AuthContext = createContext()

const AuthData = ({children}) => {
    
    const[userData,setUserData] = useState(null)
    const[loggedInUser,setloggedInUser] = useState(() => {
       const savedUser = localStorage.getItem('loggedInUser')
       return savedUser ? JSON.parse(savedUser) : null
    })

    useEffect(() => {
        const {employees,admin} = getLocalStorage()
        setUserData({employees,admin})
    },[])

    const loginUser = (user) => {
    setloggedInUser(user)

      localStorage.setItem(
          'loggedInUser',
          JSON.stringify(user)
      )
    }
    const logoutUser = () => {
      setloggedInUser(null)
      localStorage.removeItem('loggedInUser')
    }

  return (
    <AuthContext.Provider value={{...userData,loggedInUser,logoutUser,setloggedInUser:loginUser}}>
        {children}
    </AuthContext.Provider>
  )
}

export default AuthData
