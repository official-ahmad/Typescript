let greetings: string = "Hello Typescript!";
greetings.toLocaleUpperCase();            // No error, toLocaleUpperCase is a method of string  

// greetings = 6;            // Error: Type 'number' is not assignable to type 'string'
// greetings = true;         // Error: Type 'boolean' is not assignable to type 'string'

let num = 6

// num.toUpperCase();            // Error: Property 'toUpperCase' does not exist on type 'number'  
console.log(num);
console.log(greetings);

export {};