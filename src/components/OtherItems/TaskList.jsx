import React, { useContext } from 'react'
import AcceptTask from '../TaskList/AcceptTask'
import { AuthContext } from '../../context/AuthData'
import NewTask from '../TaskList/NewTask'
import FailedTask from '../TaskList/FailedTask'
import CompleteTask from '../TaskList/CompleteTask'

const TaskList = () => {
  const { loggedInUser } = useContext(AuthContext)
  return (
    <div
      id="tasklist"
      className="overflow-x-auto no-scrollbar h-[45%] mt-10 rounded-2xl flex gap-5 flex-nowrap justify-start"
    >
      {loggedInUser.user.tasks.map((elem, idx) => {
        if (elem.newTask) {
          return <NewTask key={idx} data={elem} />
        }
        if (elem.active) {
          return <AcceptTask key={idx} data={elem} />
        }
        if (elem.failed) {
          return <FailedTask key={idx} data={elem} />
        }
        if (elem.completed) {
          return <CompleteTask key={idx} data={elem} />
        }
      })}
    </div>
  )
}

export default TaskList
