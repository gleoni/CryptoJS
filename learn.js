console.log("Learning JS");

// Prompt-sync is a module that allows you to get user input from the command line
const prompt = require('prompt-sync')({ sigint: true });

// Prompt the user to enter an integer and parse it to an integer type
const testo = prompt('Inserisci un numero intero: ');
const n = parseInt(testo, 10);

// Template literal to display the entered number
console.log(`Hai inserito il numero: ${n}`);
console.log(`Il suo doppio è: ${n * 2}`);

// Read a string from the user and display it
const stringa = prompt('Inserisci una stringa: ');
console.log(`Hai inserito la stringa: "${stringa}"`);

// Examples of string manipulation
console.log(`La lunghezza della stringa è: ${stringa.length}`);
console.log(`La stringa in maiuscolo: ${stringa.toUpperCase()}`);
console.log(`La stringa in minuscolo: ${stringa.toLowerCase()}`);
console.log(`La stringa contiene "Ciao": ${stringa.includes("Ciao")}`);
console.log(`La stringa sostituita: ${stringa.replace("Ciao", "Salve")}`);

// Array of numbers
const array = [1, 2, 3, 4, 5];

// Examples of array manipulation
console.log(`Array originale: ${array}`);
console.log(`Primo elemento: ${array[0]}`);
console.log(`Lunghezza dell'array: ${array.length}`);
array.push(6);
console.log(`Array dopo aver aggiunto un elemento: ${array}`);
array.pop();
console.log(`Array dopo aver rimosso l'ultimo elemento: ${array}`);
array.splice(2, 0, 99);
console.log(`Array dopo aver inserito 99 all'indice 2: ${array}`);

// Loop through the array and display each element
console.log("Elementi dell'array:");
for (let i = 0; i < array.length; i++) {
    console.log(`Elemento ${i}: ${array[i]}`);
}

array.forEach((element, index) => {
    console.log(`${element}`);
});

// Print ASCII code of character 'A'
console.log(`Codice Ascii di "A": ${"A".charCodeAt(0)}`);
// Print character from ASCII code 66
console.log(`Carattere dal codice Ascii 66: ${String.fromCharCode(66)}`);

// Define a function to calculate the double of a number
function doppio(num) {
    return num * 2;
}
console.log(`Il doppio di ${n} è: ${doppio(n)}`);

// Define a arrow function to calculate the square of a number
const quadrato = (num) => num * num;
console.log(`Il quadrato di ${n} è: ${quadrato(n)}`);
