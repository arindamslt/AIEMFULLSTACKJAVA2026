import React from 'react'

function Register({ setState}) {
  return (
    <div style={{width:"30%",margin:"50px auto"}}>
      <h2 className='text-primary'>REGISTRATION FORM</h2>
      <input type='text' className='form-control' placeholder='ENTER YOUR USER NAME'/>
      <input type='password' className='form-control' placeholder='ENTER THE PASSWORD'/>
      <input type='text' className='form-control' placeholder='ENTER YOUR NAME'/>
      <button className='btn btn-outline-primary' onClick={()=>{ 
        setState(false);
      }} >REGISTER</button>
    </div>
  )
}

export default Register
