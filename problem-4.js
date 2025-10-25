function findMultipes(nums){
   let obj ={}
   for(i=1;i<=9;i++){
    const exp = nums.filter(num=>num%i===0).length
    obj[i]=exp
   }
   return console.log(`The result is : ${obj}`); 
   
}

findMultipes([1, 2, 8, 9, 12, 46, 76, 82, 15, 20, 100])