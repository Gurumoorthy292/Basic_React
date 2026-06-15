import React, { useState } from 'react'

function UserReg() {
    const[user,setUser] = useState({
        name: "",
        roll_no: "",
        email: "",
        dob: ""

    })
    const[loading,setLoading] = useState(false)
    const handleSubmit = (e)=> {
        e.preventDefault();
        setLoading(true);
    }
  return (
    <div>
        <h1>User Registration</h1><br />
        <form onSubmit={handleSubmit}>
            <label>Name: </label>
            <input type="text" placeholder='Enter your name'
            value={user.name}
            onChange={(e)=>setUser({...user,name:e.target.value})}/>
            <br /><br />

            <label>Email: </label>
            <input type="email" placeholder='Enter your email'
            value={user.email}
            onChange={(e)=>setUser({...user,email:e.target.value})}/>
            <br /><br />

            <label>Roll No: </label>
            <input type="text" placeholder='Enter your roll no'
            value={user.roll_no}
            onChange={(e)=>setUser({...user,roll_no:e.target.value})}/>
            <br /><br />

            <label>DOB: </label>
            <input type="date" placeholder='Enter your D.O.B'
            value={user.dob}
            onChange={(e)=>setUser({...user,dob:e.target.value})}/>
            <br /><br />

            <input type="submit" />
        </form>
        {loading && <>
        <h1>User Info</h1>
        <p><strong>Name: </strong>{user.name}</p>
        <p><strong>Email: </strong>{user.email}</p>
        <p><strong>Roll No: </strong>{user.roll_no}</p>
        <p><strong>DOB: </strong>{user.dob}</p>
        </>
        }
    </div>
  )
}

export default UserReg