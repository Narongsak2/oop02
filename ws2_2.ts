export{}
let score: number = 85;
console.log(`--- Grading Result ---`)
if (score == 85) {
    console.log(`grade = "A"` );
}else if (score >=70) {
    console.log(`grade = "B"`);
}else if(score >=60) {
    console.log(`grade = "C"`);
}else if (score >=50) {
    console.log(`grade = "D"`);
}else if (score >=40) {
    console.log(`grade = "E"`);
}else if (score >=30) {
    console.log(`grade = "F"`);
}else
    console.log("Error Case: Error: The score must be between 0 and 100.")
    console.log(`----------------------`)