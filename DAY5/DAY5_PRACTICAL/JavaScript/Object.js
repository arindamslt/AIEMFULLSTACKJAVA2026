var product={ 
    pid:'P1',
    pname:'TV',
    pqty:5,
    price:32000.00
}
console.log(product.pid,product.pname,product.pqty,product.price);
//ADD A NEW VALUE INTO THE EXISTING OBJECT
product.compnay='SONY';
console.log(product);
//REMOVE ANY ITEM FROM OBJECT
delete product.compnay;
console.log(product);
//NESTED OBJECT MEANS OBJECT WITH OBJECTS
var employee={ 
    eid:1,
    ename:'AYAN',
    address:{ 
        plotno:'AD10',
        streetnm:'SALTLAKE',
        area:{ 
            ps:'BIDHANNAGAR',
            pincode:700064
        }
    }
}
console.log(employee.ename,employee.address.plotno,employee.address.area.ps,employee.address.area.pincode);