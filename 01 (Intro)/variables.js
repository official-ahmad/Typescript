"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var greetings = "Hello Typescript!";
greetings.toLocaleUpperCase(); // No error, toLocaleUpperCase is a method of string  
// greetings = 6;            // Error: Type 'number' is not assignable to type 'string'
// greetings = true;         // Error: Type 'boolean' is not assignable to type 'string'
var num = 6;
// num.toUpperCase();            // Error: Property 'toUpperCase' does not exist on type 'number'  
console.log(num);
console.log(greetings);
