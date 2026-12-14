import React from 'react'
import { useNavigate } from 'react-router-dom'
import "./Home.css"
function Home() {
    var navigate=useNavigate();
  return (
    <div className='homeContainer'>
       
         <div className='homeContent'>
      <h2>EVENT APP</h2>
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdS1o-xjQNUTYCK5-UXaZOhHFdgy3HFqdxihjcD7WjVA&s=10"
        height={300}
        width={300}
        alt="NO IMAGE"/>
        <br/><br/>
       <button className='homeButton' onClick={()=>{
        navigate("/register")
       }}>REGISTER</button> &nbsp;&nbsp;
       <button className='homeButton' onClick={()=>{
        navigate("/login")
       }}>LOGIN</button>
       </div>
       
    </div>
  )
}

export default Home
