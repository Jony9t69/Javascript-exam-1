// Section B 
/*21
in javascript variable is a container that contain a valid value
example: x=3
        y=jony
*/

/* 22. 
object is a collection of key value pairs and its a different type of container 
example: const person = {
        name:"Jony",
         age:22,
         consol.log("hello!")}
*/

/* 23.
Array is a data another type that content data value number with a index
Example: const car = ["volvo", "BMW", "audi"];

*/

/* 24.
Function is a block of reusable code designed to perfrom a specfic task. it is a indipendent code,its like a machine if i give some inputs it will make  something with them and give me a result 
*/

/*25.
Loop is a programing structure that repeats block of code many times 
Example: for (let i = 1; i <= 5; i++) {
         console.log(i); 
*/

// Section C

//26.

let x = 5;
let y = "5";
console.log(x==y, x===y) // Both are false cause data type are not same 

// 27.

let arr = [1,2,3];
arr.pop(); // Remove last element 
arr.push(4); // Add last element 
console.log(arr);

// 28.

let obj ={name:'Jhon', age: 25};
console.log(obj.name);

//29.
let numbers= [2,4,6,8];
console.log(numbers[2]);

// 30.

let text = 'javascript';
console.log(text.slice(4,10));

//Section D

//31.

function isEven(num) {
  return num % 2 === 0;
} {
    return false;

    console.log(isEven(22));
    console.log(isEven(23));
}

isEven()


// 32.

function sumofarray() {
    let array = [1,2,3,4];
    let sum = 0;
    for(let i = 0; i<array.length; i++){
        sum = sum + array[i]
    }
    console.log(sum)
}
sumofarray()

// 33.

function countEvenNumbers(arr) {
  let count = 0;
  
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      count++;
    }
  }
  
  return count;
}


// 34.

