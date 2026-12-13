import React from 'react'
import "./Nav.css"
function Nav() {
  return (
    <div className='nmContainer'>
        
      <div className='nlContainer'>
         <h3>MY REACT APP</h3>
      </div>
      <div className='nrContainer'>
         <a href="/state">STATE</a>
          <a href="/profile">PROFILE</a>
          <a href="/props">PROPS</a>
          <a href="/pdrilling">PROPS DRILLING</a>
          <a href="/context">CONTEXT</a>
          <a href="/axios">AXIOS</a>
          <a href="/useeffect">USEEFFECT</a>
         <a href="/condrend">CONDREND</a>
          <a href="/product">PRODUCT</a>
         <a href="/preport">PRODUCTREPORT</a>
          <a href="/addproduct">ADD PRODUCT</a>
      </div>
    </div>
  )
}

export default Nav
