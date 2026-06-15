import React, { useState } from 'react'
import low from '../assets/low.png'
import Normal from '../assets/Normal.png'
import over from '../assets/over.png'
import obesity from '../assets/obesity.png'
function BMICalculator() {
    const[BMI,setBMI] = useState("");
    const[height,setHeight] = useState("");
    const[weight,setWeight] = useState("");
    const[status,setStatus] = useState("");
    const[img,setImg] = useState("");
    const BMICalc = ()=>{
        const bmi = weight / ((height/100)*(height/100));
        setBMI(bmi.toFixed(2));
        if(bmi < 18.5){
            setStatus("Under Weight");
            setImg(low);
        }
        else if(bmi < 25){
            setStatus("Normal Weight");
            setImg(Normal);
        }
        else if(bmi < 30){
            setStatus("Over Weight");
            setImg(over);
        }
        else{
            setStatus("Obesity");
            setImg(obesity);
        }
    }
    
  return (
    <div>
        <h1>BMI Calculator</h1>
        <input type="number"
        placeholder='Enter weight (in Kg)'
        onChange={(e)=>setWeight(e.target.value)}
        />
        <br /><br />
        <input type="number"
        placeholder='Enter height (in cm)'
        onChange={(e)=>setHeight(e.target.value)}
        /><br /><br />
        <button onClick={BMICalc}>Calculate BMI</button>
        <p><strong>BMI :</strong>{BMI}</p>
        <p><strong>Status :</strong>{status}</p>
        <img src={img}  />
    </div>
  )
}

export default BMICalculator