import React, { useState } from 'react'

const Checkbox = () => {
    const[language,setlanguage]=useState({
      html: false,
    css: false,
    js: false,
    })
    function handle(e){
      let {name,checked}=e.target
      setlanguage({...language,[name]:checked})
    }
  return (
    <div className='flex flex-col '>
        
     <div className='flex  '>
       <input id="html" type="checkbox" name='html' className='w-10 h-15  mx-10' onClick={handle} checked={language.html} />
      <label htmlFor="html" className='text-xl font-medium text-center py-3 '>HTML</label>
       <input id="css" type="checkbox" name='css' className='w-10 h-15 mx-10' onClick={handle} checked={language.cs} />
      <label htmlFor="css" className='text-xl font-medium text-center py-3 '>CSS</label>
       <input id="js" type="checkbox" name='js' className='w-10 h-15 mx-10' onClick={handle} checked={language.js} />
      <label htmlFor="js" className='text-xl font-medium text-center py-3 '>JS</label>
     </div>
     {language.html && 'html'}
      {language.css && 'css'}
      {language.js && 'js'}
    </div>
  )
}

export default Checkbox
