import React from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'
function UserInfo() {
     let[user,setUser]=useState([]);
    useEffect(()=>{
        axios.get("https://randomuser.me/api/?results=20")
        .then((res)=>{ 
            console.log(res.data.results);
            setUser(res.data.results);
        })
        .catch((error)=>{ 
            console.log(error);
            alert("SOMETHING WENT WRONG ON FETCHING DATA");
        })
     },[])
  return (
    <div style={{width:"50%",margin:"50px auto"}}>
      { 
        user.length>0 ?
        <table className='table table-hover '>
        <thead className='table-dark'>
            <tr>
                <th>ID</th>
                <th>NAME</th>
                <th>IMAGE</th>
                <th>GENDER</th>
                <th>EMAIL</th>
                <th>CITY</th>
            </tr>
        </thead>
        <tbody>
            { 
                user.map((element,index)=>{ 
                    return(
                        <tr>
                            <td>{ index+1}</td>
                            <td>{ element.name.first}</td>
                            <td><img src={element.picture.medium } height={80} width={80}/></td>
                             <td>{ element.gender}</td>
                              <td>{ element.email}</td>
                              <td> <td>{ element.location.city}</td></td>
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

export default UserInfo
