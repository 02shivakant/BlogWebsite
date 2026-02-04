import React from 'react'
import "./UpperStyle.css"
const UpperSec = () => {
  return (
    <div className='UpperContainer'>
      <h1 id='head'>Join Our Team</h1>
      <p id='para'>Here we upload daily Bussines and News realated Blog <br />Join us with 2000+ readers </p>
      <div className="buttons">
        <input type="text" placeholder='Enter Name..' />
        <input type="text" placeholder='Enter Email..'/>
        <button id='join'>JOIN</button>
      </div>
    </div>
  )
}

export default UpperSec
