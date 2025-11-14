let num1 = 2
let operator = '+'
let num2 = 2

let result;
if (operator == "+") {
    result = num1 + num2;
}

else if(operator == "-"){
result = num1 - num2;

}

else if(operator == "*"){
    result == num1 * num2;
}

else if(operator == "/"){
    if(num2 == 0){
    total == "cannot go";
} else{
    result = num1/num2;
}
}
else{result = "invalid operator!";}

console.log(result);