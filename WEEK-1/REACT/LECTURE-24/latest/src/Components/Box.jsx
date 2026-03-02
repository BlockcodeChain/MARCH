import React from 'react'
import { useState } from 'react'
const Box = () => {
    const[value,setvalue]=useState("")
    function handleclick(){
         setvalue("");
    }
  return (
    <div className='w-full h-screen bg-black/80  flex justify-center items-center flex-col gap-8 '>
      <form className='flex ' onSubmit={(e) => e.preventDefault()}>
         <input type='text' placeholder='kya chaihye hai ....' className='  border outline-none  focus:ring-2 focus:ring-offset-1 focus:ring-blue-300 rounded-2xl w-80 px-3 py-2 h-10 text-white ' onChange={(e)=>setvalue(e.target.value)} value={value}/>
       
      </form>
      <button className='font-medium text-white cursor-pointer border py-2 px-6 shadow-md shadow-gray-600 transition-all hover:shadow-gray-800'  onClick={handleclick}>Clear</button>
       <h1 className='mb-10 text-white text-center bg-blue-800  font-extrabold '>{value}</h1>
    </div>
  )
}

export default Box; 