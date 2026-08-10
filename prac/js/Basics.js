console.log("hello");
console.log("worlds")
process.stdout.write("helo")
process.stdout.write("bitch")

console.table({city:"jaipur"});
/* -------------------------------------------------prints----------------------------ends------------------*/
let score = 30
console.log(score)

var score2 = 30
console.log(score2)
/* -------------------------------------------------variable creation----------------------------ends------------------*/

// let gamname = "gambro"
// console.log(gamname)

// gamname = "bigdo"
// console.log(gamname)

// const username = "kabuto"
// console.log(username)
// username  = "batman"

// console.log(username)
/* -------------------------------------------------variable creation part 2----------------------------ends------------------*/

/* 
Primitive -> 
   A primitive type is like a single, loose toffee in your pocket
   Simple: It is just one item. You can see it and eat it instantly.  
   Direct: You hold the actual toffee right in your hand.
   Fixed:It cannot hold anything else inside it. A strawberry toffee is just a strawberry toffee.

   Non -Primitive ->
   A non-primitive type is like a big candy box.
   Complex: The box itself isn't a candy. Instead, it is a container that holds a collection of different items.
   Indirect: When you carry the box, you aren't holding the individual candies directly—you are holding the container that points to them.
   Flexible: You can open the box, add three more toffees, remove a chocolate bar, or change the flavors inside.

*/

// Number , Boolean, String, undefined, null, bigint, symbol <- Data types

// Primitives

let balance = 102;
let another_valance = new Number(120);

console.log(balance)
console.log(another_valance)
8
console.log(another_valance.valueOf())

console.log(typeof balance)
console.log(typeof another_valance)


let isactive = true
let isreallyactive = new Boolean(true)


//string 

let name = 'Anurag'
let name2 = "Tobi"
let name3 = `hey`

console.log(typeof name3)

let greetmessage = `Hey ${name}!`;
console.log(greetmessage)


let sm1 = Symbol('an');
let sm2 = Symbol('an');

console.log(sm1 == sm2)

console.log(sm1);

//Non - Primitive 

const username1 =  {
    "f name" : "Black",
    isloggedin : true
};

// username1.fname = "Hog"
// console.log(username1.fname);

username1["f name"] = "Hog";
console.log(username1['f name']);

let today = new  Date();
// console.log(today.getDate())

//type conversions

let heros = ["anurag",true]
console.log(heros[1])

console.log("1"+1);

let isvalue = true;
console.log(isvalue+1)

let isValue = "2abc";
console.log(typeof Number(isValue));

