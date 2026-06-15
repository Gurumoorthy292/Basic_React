import React, { useEffect, useState } from 'react'

function PasswordChecker() {
    const[pass,setPass] = useState(" ");
    const[msg, setMsg] = useState(" ");
    const check = ()=>{
        if(pass.length<5)
            setMsg("TOO SHORT");
        else
            setMsg("Accepted");
    }
  return (
    <>
    <input type = 'password'
    onChange={(e)=>setPass(e.target.value)}
    placeholder='Enter password'
    />
    
   <p><button onClick={check}>Save</button></p> 
   <p>{msg}</p>
    </>
  )
}

export default PasswordChecker