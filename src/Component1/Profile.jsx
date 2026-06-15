import React,{ useState } from 'react'

function Profile() {
    const[user,setUser]=useState({name: '',age:''})
  return (
    <div>
        <input type='text'
        placeholder='Name'
        onChange={(e)=>setUser({...user,name:e.target.value})}></input><br />
        <input type='number'
        placeholder='Age'
        onChange={(e)=>setUser({...user,age:e.target.value})}></input>
        <p>Name: {user.name}</p>
        <p>Age: {user.age}</p>
    </div>
  )
}

export default Profile