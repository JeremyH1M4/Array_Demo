'use strict'
const Armor = ["Chiha", "Panther", "is", "Cromwell"];
const tanksA = ["Tiger", "b1-bis", "Sherman", "Churchill"];

tanksA.push("Chiha");

console.log(tanksA);

Armor.pop("b1-bis");

console.log(Armor);

for (let i = 0; i < tanksA.length; i=i+1) {
    document.write(tanksA[i]);
}