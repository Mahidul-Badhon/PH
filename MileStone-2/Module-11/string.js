const str = " I am a student "
console.log(str)

/*
toUpperCase(): to convert all letters in uppercase
toLowerCase(): to convert all letters in lower case
*/ 
const upper_str = str.toUpperCase()
console.log(upper_str)

/*
trim(): trim whitespace from both start and end
trimStart(): trim whitespace from start
trimEnd(): trim whitespace from end
*/
console.log(str.trim()) //I am a student
console.log(str) // I am a student 

/*
slice(start, end): is used to cut some part from the string
*/
const new_str = str.slice(2, 7)
console.log("After slicing: ", new_str) // After slicing:   am a
console.log(str) // I am a student 

/* 
split(seperator): it splits the string based on the seperator
*/
let splitted_str = str.split("")
console.log("Using empty seperator: ")
console.log(splitted_str)

splitted_str = str.split(" ")
console.log("using whitespace as seperator: ")
console.log(splitted_str)

/*
join(): it is used to join string based on the seperator.
*/
const words = ['Hello', 'world', 'JS'];

// 1. Default (uses a comma)
const defaultJoin = words.join(); 
console.log(defaultJoin); // "Hello,world,JS"

// 2. Custom Separator (space)
const spaceJoin = words.join(' '); 
console.log(spaceJoin); // "Hello world JS"

// 3. No Separator (empty string)
const emptyJoin = words.join(''); 
console.log(emptyJoin); // "HelloworldJS"

// 4. Dash Separator
const dashJoin = words.join('-'); 
console.log(dashJoin); // "Hello-world-JS"


/* 
concat(): is used to merge strings
*/
let str2 = "I have a class"
str2 = str.concat(str2)
console.log("after concate: ", str2)
