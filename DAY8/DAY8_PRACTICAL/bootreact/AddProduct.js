import React from 'react'
import axios from 'axios'
import { useState } from 'react'
function AddProduct() {
    let[product,setProduct]=useState({ 
        pid:"",
        pname:"",
        pqty:"",
        price:""
    })
    let[msg,setMsg]=useState("");
    const refreshData=()=>{ 
        setMsg("");
        setProduct({ 
           pid:"",
        pname:"",
        pqty:"",
        price:""  
        })
    }
    const addData=()=>{
        axios.post("http://localhost:1004/product/add",product)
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
      <h2 className='text-secondary'>ADD PRODUCT</h2>
      <input type='text' value={product.pid} 
      className='form-control' placeholder='ENTER THE PID'
      onChange={(event)=>{
        setProduct({
            ...product,
            pid:event.target.value
        })
      }}
      />
       <input type='text' value={product.pname} 
      className='form-control' placeholder='ENTER THE NAME'
      onChange={(event)=>{
        setProduct({
            ...product,
            pname:event.target.value
        })
      }}
      />
       <input type='text' value={product.pqty} 
      className='form-control' placeholder='ENTER THE QUANTITY'
      onChange={(event)=>{
        setProduct({
            ...product,
            pqty:event.target.value
        })
      }}
      />
       <input type='text' value={product.price} 
      className='form-control' placeholder='ENTER THE PRICE'
      onChange={(event)=>{
        setProduct({
            ...product,
           price:event.target.value
        })
      }}
      />
      
         <button className='btn btn-outline-primary' onClick={addData}>ADD</button> &nbsp;&nbsp;
         <button className='btn btn-outline-secondary' onClick={refreshData}>REFRESH</button>
          <h4 style={{color:"red"}}>{ msg}</h4>
    </div>
  )
}

export default AddProduct
