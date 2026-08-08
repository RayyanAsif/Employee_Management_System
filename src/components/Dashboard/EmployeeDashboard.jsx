import React, { useContext } from 'react'
import Header from '../OtherItems/Header'
import TaskNum from '../OtherItems/TaskNum'
import TaskList from '../OtherItems/TaskList'
import { AuthContext } from '../../context/AuthData'
const EmployeeDashboard = () => {
  const { logoutUser , loggedInUser } = useContext(AuthContext)
  return (
    <div className='px-20 py-15 h-screen w-full'>
      <Header name={loggedInUser.user.name} logoutUser={logoutUser} />
      <TaskNum user={loggedInUser.user}/>
      <TaskList />
    </div>
  )
}

export default EmployeeDashboard
