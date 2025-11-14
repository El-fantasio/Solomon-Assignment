const students = [
    "Ajegbu Divine",
    "Akunna Chukwuemelie",
    "Akunna Chukwunonso",
    "Onyenso Goody",
    "Arinze Gideon",


]

console.log(students.length);
console.log(students[9]);
console.log(students[0]);


const divineScore = [90, 45, 12, 100];
let divineTotalScore = 0;


for (let i =0; i < divineScore.length; i++){
    const currentScore = divineScore[i];
    divineTotalScore += currentScore;

}

const divineAverageScore = divineTotalScore / divineScore.length;

console.log(`Average Score: ${divineAverageScore}`);







