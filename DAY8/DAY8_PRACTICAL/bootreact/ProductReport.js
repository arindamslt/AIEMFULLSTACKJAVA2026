import React from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'
function ProductReport() {
    let[product,setProduct]=useState([]);
    useEffect(()=>{ 
        axios.get("http://localhost:1004/product/fetch")
        .then((res)=>{ 
            console.log(res.data);
            setProduct(res.data);
        })
        .catch((error)=>{ 
            console.log(error);
            alert("SOMETHING WENT WRONG FOR FETCHING DATA");
        })
    },[])

  return (
    <div style={{width:"50%",margin:"50px auto"}}>
      <h2 className='text-success'>LIST OF AVAILABLE PRODUCTS</h2>
      { 
        product.length>0 ?
        <table className='table table-hover table-striped table-bordered '>
        <thead className='table-dark'>
            <tr>
                <th>PRODUCT ID</th>
                <th>PRODUCT NAME</th>
                <th>QUANTITY</th>
                <th>PRICE</th>
                
            </tr>
        </thead>
        <tbody>
            { 
                product.map((element,index)=>{ 
                    return(
                        <tr>
                        
                            <td>{ element.pid}</td>
                            <td>{ element.pname}</td>
                              <td>{ element.pqty}</td>
                               <td>{ element.price}</td>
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

export default ProductReport
