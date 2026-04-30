function rollDice(numberOfDice) {
    return Math.floor(Math.random() * numberOfDice) + 1;
};

console.log(rollDice(20));
console.log(rollDice(6));