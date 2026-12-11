//SPREAD OPERATOR are reponsible for coping data from one object to another 
var obj1={ 
    id:1,
    nm:'SUMAN',
    phno:'4545545'
}
var obj2={ 
    ...obj1,
    dept:'HR'
}
console.log(obj1);
console.log(obj2);
//REST PARAMETER
function fn(x,y,...data)
{
    console.log(x,y,data);
 }
 fn(10,20);
 fn(10,20,30,40);
/*function fn1()
{ 
    console.log("NORMAL FUNCTION");
}*/
const fn1=()=>{ 
    console.log("ARROW FUNCTION");
}
fn1();
 //ARROW FUNCTION
 var arr=[100,200,300];
/*arr.forEach(function(element,index){
    console.log(index,element);
 })*/
arr.forEach((element,index)=>{ 
    console.log(index,element);
})
 var newarr=arr.map((element,index)=>{ 
    return element*20;
 })
 console.log(newarr);
 //LET VS CONST VS VAR
 /*function fns()
 { 
    if(true)
        { 
           var x=25;
           console.log(x);
        }
        console.log(x);
 }*/
/*function fns()
 { 
    if(true)
        { 
           let x=25;
           console.log(x);
        }
        console.log(x);
 }*/
/*function fns()
 { 
    if(true)
        { 
           const x=25;
           console.log(x);
           x=40;
        }
        console.log(x);
 }
 fns();*/
 //PROMISE OBJECT
 var result=new Promise((resolve,reject)=>{ 
    var marks=30;
    if(marks>50)
        { 
            resolve("PASS");
        }
        else{ 
            reject("FAIL");
        }
 })
 //to call the promise object use then and catch
 result.then((res)=>{ 
    console.log(res);
 })
 .catch((error)=>{ 
    console.log(error);
 })