const readSync = require("readline-sync");

const countPrime = + readSync.question("Enter the number of prime numbers: ");
const countPrimeQuadrat = countPrime ** 2;

if (countPrime<1){
    console.log("please enter valid number");
    return;
} else if (countPrime < 2) {
    console.log(`The first ${countPrime} prime numbers are \n2`);
    return;
}

const prime = [2] ;
let lengthPrime = 1;
let i = 2;
for (let i=3; i<countPrimeQuadrat; i++){
    lengthPrime = prime.length;
    if (lengthPrime == countPrime){
        break;
    }
    for (let j=0; j<lengthPrime; j++){
        if (i % prime[j] == 0){
            break;
        } else if (prime[j] == prime[lengthPrime-1]){
            prime.push(i);
        }
    }
}
console.log(`The first ${countPrime} prime numbers are`);
for (let a of prime) console.log(a);

