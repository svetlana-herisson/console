#!/usr/bin/env node

const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
})

let count = 1;
let getNum = Math.round(Math.random() * 100);

const game = () => {
    if (count <= 3) {
        readline.question("Введите число от 0 до 100 ", user_number => {
            user_number = parseInt(user_number)
            console.log(`Попытка ${count}`);

            if (user_number === getNum) {
                console.log(`Вы угадали число "${getNum}"!!`);
                readline.close()
            } else if (user_number > getNum) {
                console.log(`Число "${user_number}" больше \n`);
                ++count
                game()
            } else if (user_number < getNum) {
                console.log(`Число "${user_number}" меньше \n`);
                ++count
                game()
            }
        })
    } else {
        console.log("Вы использовали все попытки ");
        readline.close()   
    }
}

game()