let arr = [1, 2, 3, 4, 5]
console.log(arr)
// to get elements using loop
for(const num of arr){
    console.log("Element: ", num)
}
/*
push-insert element in the last position
pop-delete an element from the last
*/
arr.push(6)
console.log("After using push: ")
console.log(arr)
arr.pop()
console.log("After using pop: ")
console.log(arr)

/* 
shift: it removes element from the first position
unshift: it adds an element from the first position
*/
arr.unshift(10)
console.log("After using unshift: ")
console.log(arr)

arr.shift()
console.log("After using shift: ")
console.log(arr)

//includes: it returns binary based on an element is present or not in a array
console.log(arr.includes(4))
console.log(arr.includes(9))

//indexof: returns the index position of an element in a array if present
console.log(arr.indexOf(3))

//concat(): merge two arrays together and stored them into a new array
let arr2 = [7,8]
let arr_new = arr.concat(arr2)
console.log("after using concat: ")
console.log(arr_new)

//slice(start, end)
let arr_sliced = arr.slice(1,3)
console.log("After using slice: ")
console.log(arr_sliced)

//splice(start, num of elements): it removes elements and from this we can include elements also
arr = [1, 2, 3, 4, 5]
let arr_spliced = arr.splice(1, 2)
console.log("After using spliced: ")
console.log(arr)
console.log("After using arr_spliced: ")
console.log(arr_spliced)

arr = [1, 2, 3, 4, 5]
arr.splice(1, 2, 10, 20)
console.log("After using arr_spliced & included: ")
console.log(arr)


//Array.isArray(): to check if it is array or not
console.log(Array.isArray(arr))

//join(): it is used to join an array elements using seperators
const fruits = ['Apple', 'Banana', 'Orange'];

// 1. Default (uses commas)
console.log(fruits.join()); // "Apple,Banana,Orange"

// 2. Custom separator (space)
console.log(fruits.join(' ')); // "Apple Banana Orange"

// 3. No separator
console.log(fruits.join('')); // "AppleBananaOrange"


//reverse an array
arr = [1, 2, 3, 4, 5]
arr.reverse()
console.log("After reversing the array: ")
console.log(arr)

//sort(): sort the array elements
arr.sort()
console.log("After the sorting: ")
console.log(arr)

//length: length of an array
console.log(arr.length)


