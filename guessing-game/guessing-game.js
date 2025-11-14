//Generate a random number bbetween 1 and 20
let unknownNumber = 
Math.floor(Math.random()* 20) + 1;

let guess = 10; //player guess
let attempts = 0; //attempts of the user

 
while(attempts < 1){
   
    attempts++;


if(guess > unknownNumber){
    console.log("Too high! Try again");

}
else if(guess < unknownNumber){
    console.log("Too low! Try again");
}
else{
    console.log("Congratulations! you guessed the number in ${attempts} attempts Right.");
}
}