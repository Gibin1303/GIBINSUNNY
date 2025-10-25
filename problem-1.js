class claculator {
  constructor(a, b) {
    this.a = a;
    this.b = b;
  }

  operationFun(operation) {
    switch (operation.toLowerCase()) {
      case "add":
        return this.a + this.b;
      case "sub":
        return this.a - this.b;
      case "multiply":
        return this.a * this.b;
      case "div":
        if (this.b === 0) {
          return "error: division by zero not possible";
        }
        return this.a / this.b;
      default:
        return "invalid operation";
    }
  }
}

const calc1 = new claculator(50,20)
console.log(`The result is: ${calc1.operationFun("div")}`);

