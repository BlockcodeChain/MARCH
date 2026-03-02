import React, { useState } from 'react'

const Checkbox = () => {
    const[ismatch,setismatch]=useState(true)
  return (
    <div>
        <label htmlFor="cb"></label>
      <input id="cb" type="checkbox" checked={ismatch} />
    </div>
  )
}

export default Checkbox
