import React from 'react'

import ContextApi from './ContextApi'
import Signup from './Signup'


function App() {
  return (
    <ContextApi>
      {/* <Star /> */}
      {/* <Signin /> */}
      <Signup />
    </ContextApi>
    
  )
}

export default App