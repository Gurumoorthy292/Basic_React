import React, { useState } from 'react'
import '../App.css'
function FontChanges() {
    const [size, setSize] = useState(16)
  return (
    <div>
        <p style = {{fontSize:`${size}px`}}>Gurumoorthy</p>
        <button onClick={()=>setSize(size+2)} className='fontc'>👍</button>
        <button onClick={()=>setSize(size-2)} className='fontc'>👎</button>
    </div>
  )
}

export default FontChanges