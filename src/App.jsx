import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { getLocalStorage, setLocalStorage } from './utils/LocalStorage'
import AuthData, { AuthContext } from './context/AuthData'

const App = () => {
  const {admin,employees,loggedInUser,setloggedInUser} = useContext(AuthContext)

  const LoginHandler = (email,pass) => {
    const AdminUser = admin.find((e) => e.email === email && e.password === pass)
    if(AdminUser){
      setloggedInUser({
        role:'admin',
        user: AdminUser
      })
      return
    }
    const employeeUser = employees.find((e) => e.email === email && e.password === pass)
    if(employeeUser){
      setloggedInUser({
        role:'employee',
        user: employeeUser
      })
      return
    }
    alert('invalid credentials')
  }

  useEffect(() => {
    if (!localStorage.getItem('employees')) {
        setLocalStorage()
      }
    }, [])

  return (
    <>
    {!loggedInUser && (<Login LoginHandler={LoginHandler}/>)}
    {loggedInUser?.role === 'admin' && (<AdminDashboard />)}
    {loggedInUser?.role === 'employee' && (<EmployeeDashboard />)}
    </>
  )
}

export default App
