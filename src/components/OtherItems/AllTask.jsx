import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthData'

const AllTask = () => {
  const { employees } = useContext(AuthContext)

  return (
    <div
      id="AlltaskScrollBar"
      className="px-10 overflow-y-auto h-75"
    >
      {employees?.map((employee) => (
        employee.tasks.map((task, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between bg-red-400 px-4 py-2 rounded-xl mb-2"
          >
            <h2>{employee.name}</h2>
            <h2>{task.title}</h2>

            <h2>
              {task.completed? "Completed" : task.failed ? "Failed" : task.newTask? "New": "Accepted"}
            </h2>
          </div>
        ))
      ))}
    </div>
  )
}

export default AllTask