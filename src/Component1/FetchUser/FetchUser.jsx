import React, { useEffect, useState } from 'react'

function FetchUser() {
    const[user,setUser] = useState([])
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then(res=>res.json())
        .then(data=>setUser(data))
    })
  return (
    <div>
        <table>
                    <tr>
                        
                        <th style={{border:"2px solid black"}}>Name</th>
                        <th style={{border:"2px solid black"}}>UserName</th>
                        <th style={{border:"2px solid black"}}>Email</th>
                    </tr>
                
        {user.map((u,index)=>(
            <tr key={index}>
                
                    <td style={{border:"2px solid black"}}>{u.name}</td>
                    <td style={{border:"2px solid black"}}>{u.username}</td>
                    <td style={{border:"2px solid black"}}>{u.email}</td>
                
                
            </tr>
        ))}
        </table>
    </div>
  )
}

export default FetchUser