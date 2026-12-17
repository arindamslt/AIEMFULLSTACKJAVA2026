import React from 'react'
import axios from 'axios'
import { useState } from 'react'
import NavClient from './NavClient'
function Booking() {
    let[booking,setBooking]=useState({ 
        eventid:"",
        noofguest:"",
        uname:"",
     
    })
    let[msg,setMsg]=useState("");
    const refreshData=()=>{ 
        setMsg("");
        setBooking({ 
          eventid:"",
          noofguest:"",
         uname:"",
        })
    }
    const addData=()=>{
        axios.post("http://localhost:1004/booking/add",booking)
        .then((res)=>{ 
            console.log(res.data);
            setMsg(res.data);
        })
        .catch((error)=>{ 
            console.log(error);

        })
    }
  return (
    <div style={{width:"60%",margin:"50px auto"}}>
     <NavClient/>
      <h2 className='text-secondary'>BOOKING EVENT</h2>
      <input type='text' value={booking.eventid} 
      className='form-control' placeholder='ENTER THE EVENT ID'
      onChange={(event)=>{
        setBooking({
            ...booking,
           eventid:event.target.value
        })
      }}
      />
      <input type='text' value={booking.noofguest} 
      className='form-control' placeholder='ENTER THE NUMBER OF GUEST'
      onChange={(event)=>{
        setBooking({
            ...booking,
           noofguest:event.target.value
        })
      }}
      />
    <input type='text' value={booking.uname} 
      className='form-control' placeholder='ENTER THE NUSERNAME'
      onChange={(event)=>{
        setBooking({
            ...booking,
           uname:event.target.value
        })
      }}
      />
         <button className='btn btn-outline-primary' onClick={addData}>BOOKING</button> &nbsp;&nbsp;
         <button className='btn btn-outline-secondary' onClick={refreshData}>REFRESH</button>
          <h4 style={{color:"red"}}>{ msg}</h4>
    </div>
  )
}

export default Booking
