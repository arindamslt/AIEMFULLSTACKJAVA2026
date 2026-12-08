//CONCRETE FUNCTION
function fn1()
{ 
    console.log("CONCRETE FUNCTION");
}
fn1();
//PARAMETERISED FUNCTION
function fn2(x,y)
{ 
    console.log(x,y);
}
fn2(10,20);
//FUNCTION WITH RETURN STATEMENT
function fn3(a,b)
{ 
    return(a+b);
}
var res=fn3(25,45);
console.log(res);
//ANNONYMOUS FUNCTION MEANS FUNCTION WITH NO NAME
function fn4(f)
{ 
    f();
    console.log(f);
}
fn4(function(){ 
    state='WB';
    console.log(state);
})
//HIGHER ORDER AND CALLBACK FUNCTION
function print()
{ 
    var city='KOLKATA';
    console.log(city);
}
function fn5(f)
{ 
    f();
    console.log(f);
}
fn5(print);//HERE fn5 is HIGHER ORDER FUNCTION AND PRINT IS A CALLBACK FUNCTION
//FUNCTION EXPRESSION
var result=function(){ 
    var qual="B.TECH";
    console.log(qual);
}
result();