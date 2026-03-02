import React from 'react'
import { useState } from 'react'
const Box2 = () => {
    const[data,setdata]=useState({
        name:"",
        email:"",
        phonenumber:"",
    })
  return (
    <div className='bg-black/90 w-full h-full '>
      <input 
        type="text" 
        placeholder='Naam likho ....' 
        value={data.name} 
        name='name'
        onChange={handleChange}
        className='px-3 py-2 rounded outline-none text-black'
      />

      <input 
        type="email" 
        placeholder='Email likho ....' 
        value={data.email} 
        name='email'
        onChange={handleChange}
        className='px-3 py-2 rounded outline-none text-black'
      />

      <input 
        type="text" 
        placeholder='Phone number likho ....' 
        value={data.phonenumber} 
        name='phonenumber'
        onChange={handleChange}
        className='px-3 py-2 rounded outline-none text-black'
      />
    </div>
  )
}

export default Box2
