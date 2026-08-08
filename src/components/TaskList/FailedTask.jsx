import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthData'

const FailedTask = ({ data }) => {
    return (
        <div className="bg-red-400 h-full w-75 rounded-2xl shrink-0 p-4 flex flex-col">

            <div className="flex justify-between items-center">
                <h4 className="bg-red-500 rounded-lg py-1 px-4">
                    {data.category}
                </h4>

                <h4>{data.date}</h4>
            </div>

            <h2 className="font-bold mt-4">
                {data.title}
            </h2>

            <p className="text-sm flex-1 overflow-y-auto scrollbar-hide">
                {data.description}
            </p>
            <div className="flex gap-2 mt-auto pt-4">
                <button className="flex-1 rounded-lg bg-green-700 hover:bg-green-800 cursor-pointer px-1 py-1 text-sm transition">
                    Mark As Completed
                </button>

                <button className="flex-1 rounded-lg bg-red-700 hover:bg-red-800 cursor-pointer px-1 py-1 text-sm transition">
                    Mark As Failed
                </button>
            </div>
        </div>
    )
}

export default FailedTask
