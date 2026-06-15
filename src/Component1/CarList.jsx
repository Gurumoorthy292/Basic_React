import React from 'react'
import cars from './Cars'
import '../App.css'

function CarList() { 
  return (
    <div className='container'>

      <h1>Car Details</h1>

      {cars.map((car, index) => (  
        <div key={index} className='card'>
          <img src={car.url} alt={car.name} className='carimage'/>
          <h2>Name: {car.name}</h2>
          <p>Color: {car.color}</p>
          <p>Price: {car.price}</p>
        </div>
      ))}
    </div>
  )
}

export default CarList