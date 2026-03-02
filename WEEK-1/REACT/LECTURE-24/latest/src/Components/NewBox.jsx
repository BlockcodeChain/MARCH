import React, { useState } from 'react'

const NewBox = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    phonenumber: "",
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setData({
      ...data,
      [name]: value,
    })
  }

  const handleClick = () => {
    setData({
      name: "",
      email: "",
      phonenumber: "",
    })
  }

  return (
    <div className='bg-black/10 w-full min-h-screen flex flex-col gap-4 p-8 text-white'>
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

      <button
        onClick={handleClick}
        className='px-4 py-2 bg-red-500 rounded hover:bg-red-700 transition-all'
      >
        Clear
      </button>

      {/* Display live */}
      <div className='mt-6 bg-gray-800 p-4 rounded'>
        <h2 className='font-bold text-lg mb-2'>Live Preview:</h2>
        <p><strong>Name:</strong> {data.name}</p>
        <p><strong>Email:</strong> {data.email}</p>
        <p><strong>Phone:</strong> {data.phonenumber}</p>
      </div>
    </div>
  )
}

export default NewBox