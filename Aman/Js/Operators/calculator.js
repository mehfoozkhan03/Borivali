const data = process.argv;
// const input = data[data.length - 1];

// const num1 = Number(data[data.length - 3]);

// const num2 = Number(data[data.length - 2]);

const num1 = +data[data.length - 3];

const num2 = +data[data.length - 2];

const opt = data[data.length - 1];


switch (opt){
    case "+":
    console.log("Addition is",num1 + num2);
    return

    case "-":
    console.log("Sub is",num1 - num2);
    return

    case "*":
    console.log("Mul is",num1 * num2);
    return

    case "/":
    console.log("Mul is",num1 / num2);
    return

    case "%":
    console.log("Mod is",num1 % num2);
    return

    default:
        console.log("Choose correct opertor..");
        break
}