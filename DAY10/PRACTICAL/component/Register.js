import React from 'react'
import axios from 'axios'
import { useState } from 'react'
function Register() {
    let[register,setRegister]=useState({ 
       uname:"",
      pass:"",
       nm:"",
      role:"",
     
    })
    let[msg,setMsg]=useState("");
    const refreshData=()=>{ 
        setMsg("");
        setRegister({ 
           uname:"",
           pass:"",
         nm:"",
        role:"",
        })
    }
    const addData=()=>{
        axios.post("http://localhost:1004/register/add",register)
        .then((res)=>{ 
            console.log(res.data);
            setMsg(res.data);
        })
        .catch((error)=>{ 
            console.log(error);

        })
    }
  return (
    <div style={{width:"30%",margin:"50px auto"}}>
      <h2 className='text-secondary'>REGISTRATION FORM</h2>
      <input type='text' value={register.uname} 
      className='form-control' placeholder='ENTER THE USERNAME'
      onChange={(event)=>{
        setRegister({
            ...register,
          uname:event.target.value
        })
      }}
      />
      <input type='password' value={register.pass} 
      className='form-control' placeholder='ENTER THE PASSWORD'
      onChange={(event)=>{
        setRegister({
            ...register,
          pass:event.target.value
        })
      }}
      />
      <input type='text' value={register.nm} 
      className='form-control' placeholder='ENTER THE NAME'
      onChange={(event)=>{
        setRegister({
            ...register,
          nm:event.target.value
        })
      }}
      />
      <input type='text' value={register.role} 
      className='form-control' placeholder='ENTER THE ROLE'
      onChange={(event)=>{
        setRegister({
            ...register,
         role:event.target.value
        })
      }}
      />
    
        
         <button className='btn btn-outline-primary' onClick={addData}>REGISTER</button> &nbsp;&nbsp;
         <button className='btn btn-outline-secondary' onClick={refreshData}>REFRESH</button>
          <h4 style={{color:"red"}}>{ msg}</h4>
    </div>
  )
}

export default Register
