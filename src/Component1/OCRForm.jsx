import React, { useState } from 'react'

function OCRForm() {
    const[stu,setStu] = useState({
        first_name: "",
        last_name: "",
        email: "",
        dob: "",
        phone: "",
        course: "",
        duration: ""
    })
  return (
    <div>
        <h1>Online Course Registration Form</h1>
        <form style={{textAlign:'left'}}>
            <label>First Name: </label>
            <input type="text" placeholder='Enter your First Name' 
            value = {stu.first_name}
            onChange={(e)=>setStu({...stu,first_name:e.target.value})}/>

            <label>Last Name: </label>
            <input type="text" placeholder='Enter your Last Name' 
            value = {stu.last_name}
            onChange={(e)=>setStu({...stu,last_name:e.target.value})}/> <br /><br />

            <label>Email: </label>
            <input type="email" placeholder='Email Address' 
            value = {stu.email}
            onChange={(e)=>setStu({...stu,email:e.target.value})}/> <br /><br />

            <label>Date of Birth: </label>
            <input type="date" 
            value = {stu.dob}
            onChange={(e)=>setStu({...stu,dob:e.target.value})}/> <br /><br />

            <label>Phone/Mobile: </label>
            <input type="number" placeholder='Mobile Number' 
            value = {stu.phone}
            onChange={(e)=>setStu({...stu,phone:e.target.value})}/> <br /><br />

            <label>Choose the course you want to enroll in</label>
            <select name="a">
                <option value="" defaultChecked>-Select-</option>
                <option value="1">React.js</option>
                <option value="2">Java</option>
                <option value="3">DBMS</option>
                <option value="4">Spring Boot</option>
                <option value="5">Hibernate</option>
            </select> <br /><br />
            <label>Preferred Course Duration</label><br />
            <input type= "radio" name="duration" value={"6"} />6 Months <br />
            <input type="radio" name="duration" value = "12"/>12 Months <br />
        </form>
    </div>
  )
}

export default OCRForm