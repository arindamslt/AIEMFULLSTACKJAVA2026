import React from 'react'
import axios from 'axios'
import { useState } from 'react'
import Nav from './Nav'
function AddEvent() {
    let[eventdata,setEventData]=useState({ 
        eventid:"",
        eventnm:"",
      eventdt:"",
       eventtm:"",
       category:"",
       venue:"",
       price:"",
       imgurl:""
    })
    let[msg,setMsg]=useState("");
    const refreshData=()=>{ 
        setMsg("");
        setEventData({ 
        eventid:"",
        eventnm:"",
      eventdt:"",
       eventtm:"",
       category:"",
       venue:"",
       price:"",
       imgurl:""
        })
    }
    const addData=()=>{
        axios.post("http://localhost:1004/event/add",eventdata)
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
      <Nav/>
      <h2 className='text-secondary'>ADD EVENT</h2>
      <input type='text' value={eventdata.eventid} 
      className='form-control' placeholder='ENTER THE EVENT ID'
      onChange={(event)=>{
        setEventData({
            ...eventdata,
           eventid:event.target.value
        })
      }}
      />
    <input type='text' value={eventdata.eventnm} 
      className='form-control' placeholder='ENTER THE EVENT NAME'
      onChange={(event)=>{
        setEventData({
            ...eventdata,
           eventnm:event.target.value
        })
      }}
      />
      <input type='date' value={eventdata.eventdt} 
      className='form-control' placeholder='CHOOSE EVENT DATE'
      onChange={(event)=>{
        setEventData({
            ...eventdata,
           eventdt:event.target.value
        })
      }}
      />
      <input type='text' value={eventdata.eventtm} 
      className='form-control' placeholder='ENTER THE TIME'
      onChange={(event)=>{
        setEventData({
            ...eventdata,
           eventtm:event.target.value
        })
      }}
      />
       <input type='text' value={eventdata.category} 
      className='form-control' placeholder='ENTER THE CATEGORY'
      onChange={(event)=>{
        setEventData({
            ...eventdata,
           category:event.target.value
        })
      }}
      />
      <input type='text' value={eventdata.venue} 
      className='form-control' placeholder='ENTER THE VANUE NAME'
      onChange={(event)=>{
        setEventData({
            ...eventdata,
           venue:event.target.value
        })
      }}
      />
    <input type='text' value={eventdata.price} 
      className='form-control' placeholder='ENTER THE PRICE'
      onChange={(event)=>{
        setEventData({
            ...eventdata,
           price:event.target.value
        })
      }}
      />
      <input type='text' value={eventdata.imgurl} 
      className='form-control' placeholder='ENTER THE IMAGE URL'
      onChange={(event)=>{
        setEventData({
            ...eventdata,
           imgurl:event.target.value
        })
      }}
      />
        
         <button className='btn btn-outline-primary' onClick={addData}>ADD</button> &nbsp;&nbsp;
         <button className='btn btn-outline-secondary' onClick={refreshData}>REFRESH</button>
          <h4 style={{color:"red"}}>{ msg}</h4>
    </div>
  )
}

export default AddEvent
