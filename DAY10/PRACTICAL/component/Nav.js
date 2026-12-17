import "./Nav.css"
function Nav() {
  return (
    <div className='nmContainer'>
        
      <div className='nlContainer'>
         <h3>EVENT ADMIN APP</h3>
      </div>
      <div className='nrContainer'>
         <a href="/addevent">ADD EVENT</a>
          <a href="/ereport">EVENT REPORT</a>
             <a href="/ereport1">EVENT VIEW</a>
          <a href="/delevent">DELETE EVENT</a>
          <a href="/updevent">UPDATE EVENT</a>
          <a href="/sevent">SEARCH EVENT</a>
           <a href="/bdetails">BOOKING DETAILS</a>
      </div>
    </div>
  )
}

export default Nav