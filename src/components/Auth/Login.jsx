import React, { useContext, useState } from 'react'

const Login = ({LoginHandler}) => {
    
    const [email,setEmail] = useState('')
    const [pass,setPass] = useState('')

    const SubmitHandler = (e) => {
        e.preventDefault()
        LoginHandler(email,pass)
        setEmail('')
        setPass('')
    }
  return (
    <div className='flex h-screen w-screen  items-center justify-center'>
      <div className='border-2 border-emerald-400 p-20 rounded-xl'>
        <h1 className='text-white px-3 py-2 font-bold'>Welcome Back!</h1>
        <h2 className='text-gray-500 text-sm px-3 mb-5'>Sign in to continue</h2>
        <form onSubmit={(e) => {
            SubmitHandler(e)
        }}
        className='flex flex-col items-center justify-center'>

            <input 
            value={email}
            onChange={(e) => {
                setEmail(e.target.value)
            }}
            required className='m-2 py-2 px-4 rounded-full text-white bg-transparent outline-none border-2 border-emerald-400 placeholder:text-gray-300' 
            type='text' placeholder='E-mail'></input>
            <input 
            value={pass}
            onChange={(e) => {
                setPass(e.target.value)
            }}
            required className='m-2 py-2 px-4 rounded-full text-white bg-transparent outline-none border-2 border-emerald-400 placeholder:text-gray-300' type='password' placeholder='Password'></input>
            <button className='bg-emerald-400 py-1 px-20 rounded-full m-4'>Log In</button>
        
        </form>
      </div>
    </div>
  )
}

export default Login
