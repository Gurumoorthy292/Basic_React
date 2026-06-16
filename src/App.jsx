import React from 'react'
import CarList from './Component1/CarList'
import FontChanges from './Component1/FontChanges'
import Toggle from './Component1/Toggle'
import Mode from './Component1/Mode'
import Profile from './Component1/Profile'
import PasswordChecker from './Component1/PasswordChecker'
import FetchUser from './Component1/FetchUser/FetchUser'
import CricketScore from './Component1/CricketScore'
import Car from './Component/Car'
import BMICalculator from './Component1/BMICalculator'
import UserReg from './Component1/UserReg'
import OCRForm from './Component1/OCRForm'
import {BrowserRouter as Router, Routes, Route, NavLink} from 'react-router-dom'
import Bikes from './Component1/Bikes'
import Trucks from './Component1/Trucks'

import Button from '@mui/material/Button';
import Home from './Component1/Home'
import Result from './Component1/Result'
function App() {
 
    return (
    <>
    {/* <Router>
      <nav style={{display:'flex', gap:'20px'}}>
        <NavLink to="/">Bikes</NavLink>  
        <NavLink to="/Cars">Cars</NavLink>
        <NavLink to="/Truck">Truck</NavLink>

      </nav>
      <Routes>
        <Route path = '/' element={<Bikes/>} />
        <Route path = '/Cars' element={<CarList/>} />
        <Route path = '/Truck' element={<Trucks/>} />
      </Routes>
    </Router> */}
    {/* <div>
      <Router>
        <nav className='navbar'>
          <NavLink to = "/">Home </NavLink>
        </nav>
        <Routes>
        <Route path = "/" element={<Home/>}></Route>
        <Route path = "/result/:regno" element = {<Result/>}></Route>
      </Routes>
      </Router>
    </div> */}

    <div>
      <OCRForm/>
    </div>
    </>
  )
}

export default App