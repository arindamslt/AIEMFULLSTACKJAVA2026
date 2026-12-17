import React from 'react'
import axios from 'axios'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
function Login() {
    let[register,setRegister]=useState({ 
       uname:"",
      pass:"",
     role:"",
     
    })
    let[msg,setMsg]=useState("");
    const refreshData=()=>{ 
        setMsg("");
        setRegister({ 
           uname:"",
           pass:"",
               role:"",
        })
    }
    var navigate=useNavigate();
    const checkLogin=(uname,pass,role)=>{
        alert(uname);
        alert(pass);
        alert(role);
        axios.get(`http://localhost:1004/register/login/${uname}/${pass}/${role}`)
        .then((res)=>{ 
            console.log(res.data);
          //  setMsg(res.data);
          if(res.data==='LOGIN SUCCESSFULL')
          {
             if(role==='admin')
             {
               navigate("/nav")
             }
             else if(role==='user'){
                navigate("/navclient")
             }
             else{
                setMsg(res.data);
             }
          }
          else{
               setMsg(msg);
          }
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
      
      <input type='text' value={register.role} 
      className='form-control' placeholder='ENTER THE ROLE'
      onChange={(event)=>{
        setRegister({
            ...register,
         role:event.target.value
        })
      }}
      />
    
        
         <button className='btn btn-outline-primary' onClick={()=>{
            checkLogin(register.uname,register.pass,register.role)
         }}>LOGIN</button> &nbsp;&nbsp;
         <button className='btn btn-outline-secondary' onClick={refreshData}>REFRESH</button>
          <h4 style={{color:"red"}}>{ msg}</h4>
    </div>
  )
}

export default Login
