import React from 'react'
import lamborghini from '../assets/lamborghini.jpg'
function Car() {
    const Car = {
        name : "BMW",
        color : "red",
        model : "X5",
        pic: lamborghini
    }
  return (
    <div>
        <h3>Car Details</h3>
       
        <p>Name: {Car.name}</p>
        <p>Color: {Car.color}</p>
        <p>Model: {Car.model}</p>
         <img src={Car.pic} height= "500px" width="500px" />
        

    </div>
  )
}

export default Car