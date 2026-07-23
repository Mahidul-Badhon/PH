let details = {
    name: "sabiha",
    designation: "teacher",
    id: 101,
    course: ["math", "english", "bangla"],
    siblings:{
        name: "sabil",
        age: 13
    },
    color: "white",
    car: "toyota",
    greet: function () {
        console.log("Hello!");
    }

}

//print object
console.log(details.name)
console.log(details["designation"])
console.log(details.siblings)

//set value
details.color = "black"
console.log(details.color)

//delete key, value
delete details.car
console.log("After deletion car: ")
console.log(details)

//looping through object
for(let key in details){
    console.log(key, details[key])
}

//get keys
console.log(Object.keys(details))
//get values
console.log(Object.values(details))
// get key values in pair
console.log(Object.entries(details))


//output
/*
sabiha
teacher
{ name: 'sabil', age: 13 }
black
After deletion car: 
{
  name: 'sabiha',
  designation: 'teacher',
  id: 101,
  course: [ 'math', 'english', 'bangla' ],
  siblings: { name: 'sabil', age: 13 },
  color: 'black',
  greet: [Function: greet]
}
name sabiha
designation teacher
id 101
course [ 'math', 'english', 'bangla' ]
siblings { name: 'sabil', age: 13 }
color black
greet [Function: greet]
[ 'name', 'designation', 'id', 'course', 'siblings', 'color', 'greet' ]
[
  'sabiha',
  'teacher',
  101,
  [ 'math', 'english', 'bangla' ],
  { name: 'sabil', age: 13 },
  'black',
  [Function: greet]
]
[
  [ 'name', 'sabiha' ],
  [ 'designation', 'teacher' ],
  [ 'id', 101 ],
  [ 'course', [ 'math', 'english', 'bangla' ] ],
  [ 'siblings', { name: 'sabil', age: 13 } ],
  [ 'color', 'black' ],
  [ 'greet', [Function: greet] ]
]
*/