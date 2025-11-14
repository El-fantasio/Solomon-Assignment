function greet(name) {
    const message = `Hello ${name}!`;

    return message;
}

const greetOnyx = greet("Onyinyechi")
console.log(greetOnyx);
console.log(hello());

function hello() {
    console.log("Hello, World!")
    console.log("i am learning programming!")
}

function add(...nums){
    let sum = 0

    for (let i = 0; i < nums.length; i++){
             sum += nums[i];

    }

return sum;
}

const addition = add(6, 10);
console.log(addition);

const multiply = (a, b) => a * b;
const subtraction = (a ,b) => a - b;

console.log(multiply(3, 9));
console.log(subtraction(10, 4))