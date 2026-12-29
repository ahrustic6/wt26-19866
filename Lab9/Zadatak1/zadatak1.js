// ZADATAK 1a

const regexA = /^\d+_.{2,}$/;

console.log("ZADATAK 1a:");

console.log(regexA.test("123_ab")); 
console.log(regexA.test("5_test"));    
console.log(regexA.test("123_abc123")); 
console.log(regexA.test("123_a"));
console.log(regexA.test("abc_test"));
console.log(regexA.test("123test"));

// ZADATAK 1b

const regexB = /^\d{2}-\d{2}-\d{4}$/;

console.log("\nZADATAK 1b:");

console.log(regexB.test("22-12-2026"));   
console.log(regexB.test("01-01-2025"));     
console.log(regexB.test("1-1-2025"));      
console.log(regexB.test("22/12/2026"));     
console.log(regexB.test("22-12-26"));       
console.log(regexB.test("abc22-12-2026"));  