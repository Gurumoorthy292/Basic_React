import React from 'react'
import Truck from './Truck'
function Trucks() {
  return (
    <div className='container'>
        <h1>Truck Details</h1>
        {Truck.map((tr,index) =>(
          <div key={index}>
          <img src={tr.url} className='carimage'/>
          <h2>Name: {tr.name}</h2>
          <p>Color: {tr.color}</p>
          <p>Price: {tr.price}</p>
          </div>
        ))}
    </div>
  )
}

export default Trucks