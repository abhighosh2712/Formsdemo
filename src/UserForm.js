import React from 'react'
import "./index.css";
import { useState } from 'react';
export default function 
UserForm() {
    const[person,setPersonData]=useState({name:"",phone_no:'',city:''})
   
    const handleOnSubmit=(event)=>{
     console.log("onsubmit")

    // console.log("name",name,"city",city,"phone_no",phone_no)
     event.preventDefault()
    }
  return (
    <div class="UserRegistration">
    <form onSubmit={handleOnSubmit}>
        <div>

            <label>
                Enter Your Name
            </label>
            <input value={person.name} placeholder='Enter your Name' onChange={e=>setPersonData({...person,name:e.target.value})}></input>
        </div>
        <div>

            <label>
                Enter Your PhoneNo
            </label>
            <input value={person.phone_no} placeholder='Enter your Phone_No' onChange={e=>setPersonData({...person,phone_no:e.target.value})}></input>
        </div>
        
        <div>

            <label>
                Enter Your City
            </label>
             <input value={person.city} placeholder='Enter your City' onChange={e=>setPersonData({...person,city:e.target.value})}></input>
        </div>
        <button type='submit'>Submit</button>
        <h2> Your name - {person.name}</h2>
        <h2> Your city - {person.city}</h2>
        <h2> Your phone_no - {person.phone_no}</h2>
        <h2>{JSON.stringify(person)}</h2>
    </form>
    </div>
  )
}
