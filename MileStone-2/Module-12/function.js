//printing something
function myHello(){
    console.log("This is hello world")
}

//sending parameters
function add(a, b){
    let sum = a+b;
    console.log("This is summation: ", sum)
}

//using return
function sub(a, b){
    let sub = a - b;
    return sub;
}

//different types of parameters
function result(name, marks){
    console.log(name+ "You have got"+marks)
}

//array as parameter
function arr(array){
    console.log("This is array: ")
    console.log(array)
}

//object as parameter
function showObject(details){
    console.log(details)
    console.log(details.name)
    console.log("This is your marks:",details["mark"])
}

myHello()
add(3, 4)
const minus = sub(10, 15)
console.log("This is the result of substitution: ", minus)
result("salim", 79)
const value = [1, 2, 3, 4, 5]
arr(value)
info = {
    name: "sakib",
    id: 101,
    mark: 85,
    section: "B"
}
showObject(info)

//output
/*
This is hello world
This is summation:  7
This is the result of substitution:  -5
salimYou have got79
This is array: 
[ 1, 2, 3, 4, 5 ]
{ name: 'sakib', id: 101, mark: 85, section: 'B' }
sakib
This is your marks: 85
*/