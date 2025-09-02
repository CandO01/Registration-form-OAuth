import React from 'react'
import { useState } from 'react'
import { createContext } from 'react'

const StarContext = createContext()

function ContextApi({children}) {
  const [fill, setFill] = useState(false);

  function changeFill(){
    setFill(prev=>!prev)
  }
  return (
   <StarContext.Provider value={{fill, changeFill}}>
    {children}
   </StarContext.Provider>
    
  )
}

export default ContextApi

export { StarContext }