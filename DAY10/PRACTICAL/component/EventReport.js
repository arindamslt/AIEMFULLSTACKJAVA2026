import React from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'
import Nav from './Nav'
function EventReport() {
    let[eventdata,setEventData]=useState([]);
    useEffect(()=>{ 
        axios.get("http://localhost:1004/event/fetch")
        .then((res)=>{ 
            console.log(res.data);
            setEventData(res.data);
        })
        .catch((error)=>{ 
            console.log(error);
            alert("SOMETHING WENT WRONG FOR FETCHING DATA");
        })
    },[])

  return (
    <div style={{width:"50%",margin:"50px auto"}}>
        <Nav/>
      <h2 className='text-success'>LIST OF AVAILABLE EVENTS</h2>
      { 
        eventdata.length>0 ?
        <table className='table table-hover table-striped table-bordered '>
        <thead className='table-dark'>
            <tr>
                <th>EVENT ID</th>
                <th>EVENT NAME</th>
                <th>EVENT DATE</th>
                <th>EVENT TIME</th>
                <th>CATEGORY</th>
                 <th>VENUE</th>
                 <th>PRICE</th>
                 <th>IMAGE</th>
            </tr>
        </thead>
        <tbody>
            { 
                eventdata.map((element,index)=>{ 
                    return(
                        <tr>
                        
                            <td>{ element.eventid}</td>
                            <td>{ element.eventnm}</td>
                              <td>{ element.eventdt}</td>
                               <td>{ element.eventtm}</td>
                                <td>{ element.category}</td>
                                <td>{ element.venue}</td>
                                <td>{ element.price}</td>
                                <td><img src={element.imgurl } height={80} width={80}/></td>
                        </tr>
                    )
                })
            }
        </tbody>
        </table>
        :<h2 style={{ color:"red"} }>NO DATA FOUND</h2>
      }
    </div>
  )
}

export default EventReport