import React from 'react'
import axios from 'axios'
import { useState } from 'react'
import Nav from './Nav'
function DelEvent() {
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
    const deletedData=(eventid)=>{
      alert(eventid);
        axios.delete(`http://localhost:1004/event/del/${eventid}`)
        .then((res)=>{ 
            console.log(res.data);
            setMsg(res.data);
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
         <button className='btn btn-outline-primary' 
         onClick={()=>{ 
          deletedData(eventdata.eventid)
         }}>DELETE</button> &nbsp;&nbsp;
         <button className='btn btn-outline-secondary'
          onClick={refreshData}>REFRESH</button>
          <h4 style={{color:"red"}}>{ msg}</h4>
    </div>
  )
}

export default DelEvent
