import React from 'react'

const Basic = () => {
  const arr=["aanshi","ishi","foxora","eglionfox","kiwi"]
  return (
    <div>
      {
        arr.map((elem,id)=>(
          <h1>{elem}</h1>
        ))
      }
    </div>
  )
}

export default Basic
