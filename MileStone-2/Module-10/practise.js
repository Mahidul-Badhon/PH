const arr = [1, 2, 3, 2, 3, 1, 4, 5]
const new_arr= []
for( let i = 0; i < arr.length; i++ ){
    if( new_arr.includes(arr[i])){
        continue;
    }
    else{
        new_arr.push(arr[i])
    }
}
console.log(new_arr)

//pr-2
const mixed = [1, 3, "food", 4, "frutis", "roti"]
const num = []
const wrd = []
for(const item of mixed){
    if(typeof(item) === "string"){
        wrd.push(item)
    }
    else{
        num.push(item)
    }
}
console.log(num)
console.log(wrd)