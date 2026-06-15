import React from 'react'

function Greeting() {
    const date = new Date().getDate();
    const greet = date < 12 ? "Good Morning" : date < 17? "Good Afternoon" : "Good Evening";
  return (
    <div>
        <h1>🤗{greet}</h1>

    </div>
  )
}

export default Greeting