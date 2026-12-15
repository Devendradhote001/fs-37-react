import React, { use, useState } from 'react'

const Register = ({setToggle}) => {

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")


  return (
    <div className=' flex flex-col items-center'>
        <h1>Registration Form</h1>
      <form className='flex flex-col gap-3 rounded-xl border border-gray-300 p-6 bg-whites shadow-lg' action="">


        <input onChange={(e) => setName(e.target.value)} className='p-2 rounded outline-none border border-gray-300' type="text" placeholder='Name' />


        <input onChange={(e) => setEmail(e.target.value) } className='p-2 rounded outline-none border border-gray-300' type="text" placeholder='email' />


        <input onChange={(e) => setPassword(e.target.value) } className='p-2 rounded outline-none border border-gray-300' type="text" placeholder='Password' />


        <button className='p-2 bg-blue-600 text-white rounded'>Register</button>
        <p className='text-sm'>Already have an account? <span onClick={() => setToggle((prev) => !prev )} className='text-blue-600 cursor-pointer'>Login here</span></p>
      </form>

      <h1>Name - {name}</h1>
      <h1>Email - {email}</h1>
      <h1>Password - {password}</h1>

    </div>
  )
}

export default Register
