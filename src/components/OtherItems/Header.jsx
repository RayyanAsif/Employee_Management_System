import React from 'react'

const header = ({name,logoutUser}) => {
  return (
    <div className='flex items-end justify-between'>
      <h1 className='text-3xl'>Hello <br /> <span className='text-4xl font-bold'>{name} 👋</span> </h1>
      <button onClick={logoutUser} className='bg-red-500 px-4 py-1 rounded-full active:scale-95 cursor-pointer hover:bg-blue-700'>Log Out</button>
    </div>
  )
}

export default header
