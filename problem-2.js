function oddNumberPrint(num) {
  let arr = [];
  if (num === 0)  return
  for (i = 1; i <= num * 2; i += 2) {
    arr.push(i);
  }
  return console.log(arr);
}

oddNumberPrint(10);
