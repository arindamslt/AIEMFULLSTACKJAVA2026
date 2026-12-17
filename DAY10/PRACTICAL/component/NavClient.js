import "./Nav.css"
function NavClient() {
  return (
    <div className='nmContainer'>
        
      <div className='nlContainer'>
         <h3>EVENT CLIENT APP</h3>
      </div>
      <div className='nrContainer'>
             <a href="/ereport2">EVENT VIEW</a>
          <a href="/scevent">SEARCH EVENT</a>
               <a href="/booking">BOOKING</a>
          <a href="/breport">BOOKING REPORT</a>
         
      </div>
    </div>
  )
}

export default NavClient