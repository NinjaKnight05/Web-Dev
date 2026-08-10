// function greet(name){
//     console.log(`hello ${name}`)
// }

// greet('rob')

function makeTea(typeoftea) {
  return `Making ${typeoftea}`;
}
console.log(makeTea("lemon tea"));

function orderTea(teatype) {
  function confirmorder() {
    return `order confirmed for chai`;
  }
  return confirmorder();
}
console.log(orderTea("chai"));

//arrow funtion

const calculatetotal = (price, quantity) => {
  return price * quantity;
};

// const calculatetotal = (price,quantity) =>  price *quantity

// let totalcost = calculatetotal(490,300)
// console.log(totalcost)

// function makeTea(typeoftea){
//     return `maketea:${teafn}`;
// }
// function processteaorder(teafn){
//     teafn('earl grey')
// }

// console.log(processteaorder(makeTea))
function createteamaker(name) {
  let score = 100;
  return function (teatype) {
    return `making ${teatype} ${name} ${score}`;
  };
}

let teamaker = createteamaker("anurag");
let result = teamaker("green tea");
console.log(result);

const a = 18;
const b = 24;

// Addition of two values
function add(a, b) {
  return a + b;
}
console.log(add(a,b))

function filterNumbers(arr) {
  return arr.filter(item => typeof item === "number");
}

console.log(filterNumbers([1, "ab", 2, 3])); 
