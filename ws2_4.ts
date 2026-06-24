export{}
let Sc: number[] = [75,85,95,64,35];
let Ct: [number,string] = [1,"John Doe"];
let total: number = 0;

console.log("Score: %s", Sc.join(','));
console.log("Student ID: %d, Name: %s", Ct[0], Ct[1]);

for (let i: number = 0; i < Sc.length; i++) { 
  console.log("Test %d Score: %d", i + 1 ,Sc[i]);

total += Sc[i];
}
console.log("Total Score: %d", total);
console.log("Average Score: %d", total / Sc.length);
