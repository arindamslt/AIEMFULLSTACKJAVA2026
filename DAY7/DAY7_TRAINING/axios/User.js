import React from 'react'
import axios from 'axios'
import { useState } from 'react'
function User() {
    let[user,setUser]=useState([]);
     let[data,setData]=useState([]);
     const filerData=(event)=>{ 
     if(event.target.value==='male')
        {
            setUser(data.filter((element,index)=>{ 
                return element.gender==='male'
            }))
        }
         else if(event.target.value==='female')
        {
            setUser(data.filter((element,index)=>{ 
                return element.gender==='female'
            }))
        }
        else{ 
            setUser(data)
        }
     }
    const getData=()=>{ 
        axios.get("https://randomuser.me/api/?results=20")
        .then((res)=>{ 
            console.log(res.data.results);
            setUser(res.data.results);
            setData(res.data.results);
        })
        .catch((error)=>{ 
            console.log(error);
            alert("SOMETHING WENT WRONG FROM FETCHING");
        })
    }
  return (
    <div style={{width:"50%",margin:"50px auto"}}>
      <h2 className='text-primary'>USER INFORMATION</h2>
      <button className='btn btn-outline-warning' onClick={getData}>GET DATA</button>
      { 
         user.length>0 &&(
            <div>
            <input type="radio" name="gender" value="all" onChange={filerData} defaultChecked/>ALL
             <input type="radio" name="gender" value="male" onChange={filerData}/>MALE
              <input type="radio" name="gender" value="female" onChange={filerData}/>FEMALE 
              </div>   
         )
      }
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

export default User
