import React, { useState } from 'react'

function Mode() {
    const [mode,setMode] = useState(false)
  return (
    <div style={{backgroundColor: mode?'black':'white',color:mode?'white':'black',height:'100vh'}}>
    <button onClick={()=> setMode(!mode)}>Toggle</button>
    <p>Hello</p>
    </div>
  )
}
export default Mode