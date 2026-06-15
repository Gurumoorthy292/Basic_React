import React from 'react'

function Greetings() {
    const date = new Date().getDate();
    const greet = date < 12 ? "Good Morning!" : date < 17 ? "Good Afternoon!" : "Good Evening!"
  return (
    <div style={{ fontWeight: 'bold' , textAlign : 'left',marginRight: '400px',marginLeft:'250px'}}>
        <p><h1>{greet}</h1></p>
        <p><h1>Welcome to your</h1></p>
        <p><h1>Wipro Dashboard.</h1></p>
        
    </div>
  )
}

export default Greetings