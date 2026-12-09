import React from 'react'
import "./Profile.css"
import { useState } from 'react'
function Profile() {
    let[state,setState]=useState("");
    let[data,setData]=useState({ 
        name:"",
        gender:"",
        email:"",
        description:""
    })
    let[theme,setTheme]=useState({ 
        bgcolor:"",
        text:"",
        title:""
    })
    const changeTheme=(event)=>{ 
      if(event.target.checked)
        { 
                      setTheme({ 
                bgcolor:"black",
                text:"white",
                title:'CHANGE TO DARK MODE'
            })
        }
        else
            { 
                  setTheme({ 
                bgcolor:"white",
                text:"black",
                title:'CHANGE TO LIGHT MODE'
            })
            }
    }
    const changeRajat=()=>{ 
        setState("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhb-b62Lu09yNnhfxURDjrSn6jaYB8p3MQe7lvpQWUnQ&s=10");
        setData({ 
          name:"RAJAT SHARMA",
          gender:"MALE",
          email:"rj@gmail.com",
          description:"HE IS FLEXIBLE LEADER"  
        })
    }
     const changeRiya=()=>{ 
        setState("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0QKvzrznAYuj8AuEaJg0Xbvt9aCn0Sxw6sXcq3B6taA&s=10");
        setData({ 
          name:"RIYA SEN",
          gender:"FEMALE",
          email:"rm@gmail.com",
          description:"SHE IS DYNAMIC LEADER"  
        })
    }
  return (
    <div className='mainContainer'>
     
      <div className='leftContainer'>
         <img src={state }
           height={200}
           width={200}
           alt="NO IMAGE"/>
      </div>
      <div className='rightContainer' style={{ backgroundColor:theme.bgcolor,color:theme.text} }>
       <h3>NAME:{ data.name}</h3>
       <h3>GENDER:{ data.gender}</h3>
       <h3>EMAIL:{data.email }</h3>
       <h3>DESCRIPTION:{data.description }</h3>
       <h3>TITLE:{ theme.title}</h3>
       <button onClick={changeRajat}>RAJAT</button> &nbsp;&nbsp;
       <button onClick={changeRiya}>RIYA</button>
       
       <br/><br/>
       <input type="checkbox" onChange={changeTheme}/>
      </div>
    </div>
  )
}

export default Profile
