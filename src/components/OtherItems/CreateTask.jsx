import React, { useState } from 'react'

const CreateTask = () => {

    const [title, setTaskTitle] = useState('')
    const [date, setDate] = useState('')
    const [assign, setAssign] = useState('')
    const [category, setCategory] = useState('')
    const [description, setDescription] = useState('')

    const SubmitHandler = (e) => {
        e.preventDefault()

        const newTask = {
            title: title,
            date: date,
            category: category,
            description: description,
            active: false,
            completed: false,
            newTask: true,
            failed: false
        }

        console.log("NEW TASK:", newTask)

        const data = JSON.parse(localStorage.getItem('employees'))

        data.forEach((elem) => {
            if (elem.name === assign) {
                elem.tasks.push(newTask)
            }
        })

        localStorage.setItem('employees', JSON.stringify(data))

        setTaskTitle('')
        setDate('')
        setAssign('')
        setCategory('')
        setDescription('')
    }
    return (
        <div className="w-full py-4">
            <form onSubmit={(e) => {
                SubmitHandler(e)
            }} className="w-full flex gap-10 border p-6 rounded-lg">

                <div className="w-1/2 flex flex-col">
                    <div>
                        <h3 className="mb-1">Task Title</h3>
                        <input
                            type="text"
                            placeholder="Make UI Design"
                            className="w-full border p-2 rounded"
                            value={title}
                            onChange={(e) => {
                                setTaskTitle(e.target.value)
                            }}
                        />
                    </div>

                    <div>
                        <h3 className="mb-1">Date</h3>
                        <input
                            type="date"
                            className="w-full border p-2 rounded text-white"
                            value={date}
                            onChange={(e) => {
                                setDate(e.target.value)
                            }}
                        />
                    </div>

                    <div>
                        <h3 className="mb-1">Assign To</h3>
                        <input
                            type="text"
                            placeholder="Employee Name"
                            className="w-full border p-2 rounded"
                            value={assign}
                            onChange={(e) => {
                                setAssign(e.target.value)
                            }}
                        />
                    </div>

                    <div>
                        <h3 className="mb-1">Category</h3>
                        <input
                            type="text"
                            placeholder="Design"
                            className="w-full border p-2 rounded"
                            value={category}
                            onChange={(e) => {
                                setCategory(e.target.value)
                            }}
                        />
                    </div>

                    <button className="bg-blue-500 text-white mt-4 cursor-pointer active:scale-95 p-2 rounded hover:bg-blue-600">
                        Create Task
                    </button>
                </div>

                <div className="w-1/2">
                    <h3 className="mb-1">Description</h3>
                    <textarea
                        rows="12"
                        placeholder="Write task description..."
                        className="w-full border p-2 rounded"
                        value={description}
                        onChange={(e) => {
                            setDescription(e.target.value)
                        }}
                    ></textarea>
                </div>
            </form>
        </div>
    )
}

export default CreateTask
