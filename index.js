const numbers = [1,2,3,4,3,2,1,6,7,6,1]
function findOccurences(){
  const result = {}
  for(let i=0;i<numbers.length;i++){
    let c = 0;
    if(!result[numbers[i]]){
      result[numbers[i]] = 1
    } else {
      result[numbers[i]] = result[numbers[i]] + 1
    }
  }
  console.log(result)
}
findOccurences()
/**************************************************************************************************************************************************************************************************************/

// 2nd largest number
const nums = [3,4,5,6,7,9]
function secondLargest(){
  let largest = -Infinity;
  let secondLargest = -Infinity;

  for(let i = 0; i < nums.length; i++){
    if(nums[i] > largest){
      secondLargest = largest;
      largest = nums[i]
    } else if( nums[i] > secondLargest && nums[i] !== largest) {
      secondLargest = nums[i];
    }
  }
  console.log(secondLargest)
}
secondLargest()
/**************************************************************************************************************************************************************************************************************/

// Even and odd numbers count
const evenOddNumbers = [12,13,14,15,16]
function evenOddNumbersFunc(){
  const res = {
    even:0,
    odd:0
  }
  for(let num of evenOddNumbers){
    if(num % 2 == 0){
      res.even = res.even + 1
    } else {
      res.odd = res.odd + 1
    }
  }
  console.log(res)
}
evenOddNumbersFunc()
/**************************************************************************************************************************************************************************************************************/

// Sum of digits of a number
const number = 123
const sum = String(number).split('').reduce((acc, n) => (acc = acc + +n), 0)
console.log(sum)

/**************************************************************************************************************************************************************************************************************/

// Group by
const orders = [
  { orderId: 101, amount: 500, status: "pending" },
  { orderId: 102, amount: 1200, status: "completed" },
  { orderId: 103, amount: 800, status: "pending" },
  { orderId: 104, amount: 2000, status: "completed" },
  { orderId: 105, amount: 1500, status: "cancelled" }
];
/*
function groupByStatus(key){
  let result = {}
  for(let o of orders){
    const gKey = o[key]
    if(!result[gKey]){
      result[gKey] = []
    }
    result[gKey].push(o)
  }
  console.log(result)
}
groupByStatus("status")
*/
const grouped = Object.groupBy(orders, order => order.status);
console.log(grouped)

/**************************************************************************************************************************************************************************************************************/

// find the missing number from array
const myNums = [2, 3, 1, 5]
function missingNumber(){
  const n = myNums.length + 1;
  const epxectedSum = n * (n+1) / 2;
  const actualSum = myNums.reduce((acc, n) => acc+=n ,0)
  const miss = epxectedSum - actualSum
  console.log(miss)
}
missingNumber()

/**************************************************************************************************************************************************************************************************************/

// Remove duplicates
const duplicates = [1,1,2,34,5,6,7,4,4,7,3];
function removeDuplicates(){
  const unique = []
  for(let num of duplicates){
    if(!unique.includes(num)){
      unique.push(num)
    }
  }
  console.log(unique)
}
removeDuplicates()

/**************************************************************************************************************************************************************************************************************/

//Find duplicates
function duplicatesArray(){
  const count = {};
  const dups = [];
  let objDups = {}
  
  for(let num of duplicates){
   if(!count[num]){
    count[num] = 1
   } else{
    count[num] = count[num] + 1
   }

   if(count[num] >= 2){
    dups.push(num)
    objDups = {
      ...objDups,
      [num]:count[num]
    }
   }
  }
  console.log(count)
  console.log(dups)
  console.log(objDups)

} 
duplicatesArray()

/**************************************************************************************************************************************************************************************************************/



