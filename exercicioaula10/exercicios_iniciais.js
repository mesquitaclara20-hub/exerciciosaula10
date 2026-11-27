// 1. Peça duas notas ao usuário e mostre a média
let nota1 = Number(prompt("Digite a primeira nota:"));
let nota2 = Number(prompt("Digite a segunda nota:"));

let media = (nota1 + nota2) / 2;

console.log("A média é:", media);


// 2. Peça um número e mostre true se ele for par
let numero = Number(prompt("Digite um número:"));

let par = numero % 2 === 0;

console.log("O número é par?", par);


// 3. Peça a idade e mostre true se tiver entre 14 e 17 anos
let idade = Number(prompt("Digite sua idade:"));

let adolescente = idade >= 14 && idade <= 17;

console.log("Está entre 14 e 17 anos?", adolescente);