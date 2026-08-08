import React from 'react'

const TaskNum = ({user}) => {
  return (
    <div className='flex mt-10 justify-between gap-5 screen'>
      <div className='w-[45%] bg-red-400 rounded-2xl px-9 py-8'>
        <h1 className='font-medium text-2xl'>{user.tasks.filter(tasks => tasks.newTask).length}</h1>
        <h1 className='font-medium text-2xl'>New Task</h1>
      </div>
      <div className='w-[45%] bg-blue-400 rounded-2xl px-9 py-8'>
        <h1 className='font-medium text-2xl'>{user.tasks.filter(tasks => tasks.active).length}</h1>
        <h1 className='font-medium text-2xl'>Accepted Task</h1>
      </div>
      <div className='w-[45%] bg-green-400 rounded-2xl px-9 py-8'>
        <h1 className='font-medium text-2xl'>{user.tasks.filter(tasks => tasks.completed).length}</h1>
        <h1 className='font-medium text-2xl'>Completed Task</h1>
      </div>
      <div className='w-[45%] bg-yellow-400 rounded-2xl px-9 py-8'>
        <h1 className='font-medium text-2xl'>{user.tasks.filter(tasks => tasks.failed).length}</h1>
        <h1 className='font-medium text-2xl'>Failed Task</h1>
      </div>
    </div>
  )
}

export default TaskNum
