const readSync = require("readline-sync");

let invest = + readSync.question("The amount invested: ");
const annualInterest = + readSync.question("Annual interest rate: ")/100;
const yearsDuration = + readSync.question("Years to project: ");

const monthlyInterest = annualInterest/12;
for (let i = 1; i<=yearsDuration; i++){
    invest =((invest+invest*monthlyInterest)/invest)**12
    invest =+invest.toFixed(4)
    console.log(`Year ${i}, value: ${invest}`)
}