// function with name
function sub(x,y){
    return x-y;
}
sub(41,5)

// function without name - anonymous func
var div = function(x,y){
    return x/y;
}
div(25,5)

// arrow function
var mul = (x,y)=>{
    return x*y;
}

// var mul = (x,y)=>x*y;
mul(2, 6)

// task to create function to add all given inputs

function add(){
    let sum = 0;
    for(let i=0;i<arguments.length;i++){
        sum = sum + arguments[i];
    }
    return sum;
}

add(4,5,3)
