import React from 'react'
import axios from 'axios'
import { useState } from 'react'
import Nav from './Nav'
function UpdEvent() {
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
    
    const refreshData=()=>{ 
      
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
    const updateData=(eventid)=>{
      alert(eventid);
        axios.put(`http://localhost:1004/event/upd/${eventid}`,eventdata)
        .then((res)=>{ 
            console.log(res.data);
          
        })
        .catch((error)=>{ 
            console.log(error);

        })
    }
  return (
    <div style={{width:"50%",margin:"50px auto"}}>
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
       <input type='text' value={eventdata.price} 
      className='form-control' placeholder='ENTER THE PRICE'
      onChange={(event)=>{
        setEventData({
            ...eventdata,
           price:event.target.value
        })
      }}
      />
         <button className='btn btn-outline-primary' 
         onClick={()=>{ 
          updateData(eventdata.eventid)
         }}>UPDATE</button> &nbsp;&nbsp;
         <button className='btn btn-outline-secondary'
          onClick={refreshData}>REFRESH</button>
         
    </div>
  )
}

export default UpdEvent
