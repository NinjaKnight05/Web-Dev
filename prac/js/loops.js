let num1 = 1
let num2 = 4

if (num1 < num2){
    console.log("num2 is a greater then num1 ")
} else{
    console.log('lier')
}

let username = "chai";
let another_name = "bad";

if (username == another_name){
    console.log("goof")
}else {
    console.log('pick any other')
}


let score = [];

if (typeof score === 'object'){
    console.log('yes this is a number')
}else {
    console.log('no')
}

let ischaiready = false

if (ischaiready){
    console.log('ready')
}else{
    console.log('not ready')
}

let  items = []

if (items.length===0){
    console.log('array is empty')
}else{
    console.log('not empyty')
} 


//for loops 

// let arr = ["green tea","black tea","chai","oolang tea"]
// let selectedTeas = []

// for (let i=0;i<arr.length;i++){
//     if(arr[i]==="chai"){
//         break;
//     }
//     selectedTeas.push(arr[i])
// }
// console.log(selectedTeas)

let place = ["London","New York","Paris","Berlin"]
let visitedCities = []

for (i=0;i<place.length;i++){
    if (place[i]==="Paris"){
        continue;
    }
    visitedCities.push(place[i])
}
console.log(visitedCities)

//for-of loop

let teaTypes = ["chai","green tea","herbal tea","black tea"];
prefferedTeas = [];

for (const i of teaTypes) {
    if (i ==="herbal tea"){
        continue;
    }
    prefferedTeas.push(i)
}
console.log(prefferedTeas)

let num = [1,2,3,4,5]
small_nums = []

for (const i of num) {
    if(i==4){
    break
    }
    small_nums.push(i)
}
console.log(small_nums)

//for-in loop 

// let citisPopulation ={
//     London : 890000,
//     "New York":840000,
//     Paris : 2200000,
//     Berlin: 3500000
// };
// cityPopulationa = {}

// // console.log(Object.values(citisPopulation)) 
// for (const i in citisPopulation) { 
//     if(i=='Berlin'){
//         break;
//     }
//     // console.log(citisPopulation[i])
//     cityPopulationa[i] = citisPopulation[i];
// }
// console.log(cityPopulationa);

let WorldCities = {
  "London": 89000000,
  "New York": 84000000,
  "Paris": 220000,
  "Berlin": 350000,
};

let LargeCities = {}

for (const i in WorldCities) {
    if(WorldCities[i] < 3000000){
        continue;
    }
    LargeCities[i]=WorldCities[i]
}
console.log(LargeCities)
    
//for-each loop

let teacollections = ["green tea", "herbal tea", "chai", "black tea"];
availaibleteas = [];

// teacollections.forEach(tea => {
//     console.log(tea)
// });

teacollections.forEach(function(tea) {
    if (tea ==="chai"){
        return;
    }
    availaibleteas.push(tea)
});
console.log(availaibleteas)


let Wordplace = ["London", "New York", "Paris", "Berlin"];
let Travel = [];

Wordplace.forEach(function(ghumo) {
    if(ghumo === "Paris"){
        return
    }
    Travel.push(ghumo)
});
console.log(Travel)

//for loop
let nums = [2,5,7,9]
doublednums = []

for(let i=0;i<nums.length; i++){
    if(nums[i]===7){
        continue;
    }
    doublednums.push(nums[i]*2)
}
console.log(doublednums)

// for-of loop
let chais = ["chai","green tea","black tea","jasmine tea","herbal tea"]
shortteas = [];

for (const i of chais) {
    if(i.length > 10){
        break;
    }
    shortteas.push(i)
}
console.log(shortteas)

