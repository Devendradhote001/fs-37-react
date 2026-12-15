import React from 'react'

const Login = ({setToggle}) => {
  return (
    <div className=' flex flex-col items-center'>
        <h1>Login Form</h1>
      <form className='flex flex-col gap-3 rounded-xl border border-gray-300 p-6 bg-whites shadow-lg' action="">
        <input className='p-2 rounded outline-none border border-gray-300' type="text" placeholder='Email' />
        <input className='p-2 rounded outline-none border border-gray-300' type="text" placeholder='Password' />
        <button className='p-2 bg-blue-600 text-white rounded'>Register</button>
        <p className='text-sm'>Don't have an account? <span onClick={() => setToggle((prev) => !prev )} className='text-blue-600 cursor-pointer'>Register here</span></p>

      </form>
    </div>
  )
}

export default Login
