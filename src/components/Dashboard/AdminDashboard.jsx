import React, { useContext } from 'react'
import Header from '../OtherItems/Header'
import CreateTask from '../OtherItems/CreateTask'
import AllTask from '../OtherItems/AllTask'
import { AuthContext } from '../../context/AuthData'
const AdminDashboard = () => {
    const { logoutUser , loggedInUser } = useContext(AuthContext)
    return (
        <div className='h-full w-full px-10 py-5'>
            <Header name={loggedInUser.user.name} logoutUser={logoutUser}/>
            <CreateTask />
            <AllTask />
        </div>
    )
}

export default AdminDashboard
