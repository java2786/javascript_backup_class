// callback is function in function
// callback is function as an argument

let a = 5; // used as arguments
let b = 2; // used as arguments

function add(x, y) {
    return x + y;
}

let r = add(a, b)
console.log(r);



let d = 5; // used as arguments

function square(x) {
    return x * x;
}

let s = square(d)
console.log(s);


// callback

let f = function () {
    console.log("a function");
}; // used as arguments

function myfunc(cb) { // callback
    cb()
}

myfunc(f)

// ==============

function greet(name, cb) {
    console.log("Welcome " + name);
    cb(function () {
        console.log("Good Bye")
    });
}


greet("Ramesh", function (cb) {
    console.log("Eating lunch");
    cb()
})

// callback hell

// promise is solution to callback hell
// chain

let greetPromise = new Promise(function (reslove, reject) {
    setTimeout(function () {
        // logic - if else
        // reslove("Success"); // success - data
        reject("Could not greet");  // fail - error
    }, 0)
});

greetPromise
.then(function(data){
    console.log(data,": task 1")
}).then(function(){
    console.log("task 2")
}).then(function(){
    console.log("task 3")
}).then(function(){
    console.log("task 4")
}).catch(function(err){
    console.log(err)
})


// promise

// send request to backend and wait for response
// fetch("abc")
fetch("https://jsonplaceholder.typicode.com/posts/3")
.then(function(res){
    return res.json();
}).then(function(data){
    console.log(data);
}).catch(function(errMessage){
    console.log("Error occurred:")
    console.log(errMessage)
})


// async

async function myFunc(){
    try{
        let res = await fetch("https://jsonplaceholder.typicode.com/posts/3")
        let data = await res.json();
        console.log(data);
    } catch(err){
        console.log("err: ")
        console.log(err)
    }
}

myFunc()