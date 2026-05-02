import React from 'react'
import "./index.css";
import { useState } from 'react';
export default function 
UserRegistration() {
    const[name,setUserName]=useState("")
    const[phone_no,setPhoneNo]=useState("")
    const[city,setCity]=useState("")
    const handleUsernameChange=(event)=>{
        setUserName(event.target.value)
        console.log("name",name)
    }
    const handlePhoneNoChange=(event)=>{
        setPhoneNo(event.target.value)
        console.log("phone_no",phone_no)
    }
    const handleCityChange=(event)=>{
        setCity(event.target.value)
        console.log("city",city)
    }
    const handleOnSubmit=(event)=>{
     console.log("onsubmit")

     console.log("name",name,"city",city,"phone_no",phone_no)
     event.preventDefault()
    }
  return (
    <div class="UserRegistration">
    <form onSubmit={handleOnSubmit}>
        <div>

            <label>
                Enter Your Name
            </label>
            <input placeholder='Enter your Name' onChange={handleUsernameChange}></input>
        </div>
        <div>

            <label>
                Enter Your PhoneNo
            </label>
            <input placeholder='Enter your Phone No' onChange={handlePhoneNoChange}></input>
        </div>
        
        <div>

            <label>
                Enter Your City
            </label>
            <input placeholder='Enter your City' onChange={handleCityChange}></input>
        </div>
        <button type='submit'>Submit</button>
    </form>
    </div>
  )
}
