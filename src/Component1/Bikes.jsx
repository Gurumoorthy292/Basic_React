import React from 'react'
import Bike from './Bike'
function Bikes() {
  return (
    <div className='container'>
        <h1>Bike Details</h1>
        {Bike.map((bi,index) =>(
          <div key={index}>
          <img src={bi.url} className='carimage'/>
          <h2>Name: {bi.name}</h2>
          <p>Color: {bi.color}</p>
          <p>Price: {bi.price}</p>
          </div>
        ))}
    </div>
  )
}

export default Bikes