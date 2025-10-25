function generateOdd(num) {
  let nums = num % 2 === 0 ? num - 1 : num;
  let array = [];
  for (i = 1; i <= nums; i++) {
    array.push(2 * i - 1);
  }
  return console.log(array);
}

generateOdd(100);
