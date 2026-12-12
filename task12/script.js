let p = 151100;
let r = 0.10;
let t = 3;
let n = 1;

let A = p*(1+(r/n))^(n*t);

let compoundInterest = A-p;
 console.log("the conpound interest"+ t +"years is:"+ compoundInterest);