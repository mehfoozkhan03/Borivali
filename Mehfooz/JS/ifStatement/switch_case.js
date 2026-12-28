const data = process.argv;
// console.log("🚀 ~ data:", data);

const input = data[data.length - 1];

const num_1 = data[data.length - 3];
console.log("🚀 ~ num_1:", num_1)
const num_2 = data[data.length - 2];
console.log("🚀 ~ num_2:", num_2)
const opt = data[data.length - 1];
console.log("🚀 ~ opt:", opt)

switch (input) {
  case "aman":
    console.log("hello i am aman");
    break;

  case "mehfooz":
    console.log(`good morning! hello ${input} how are you.`);
    break;

  default:
    console.log("please write something...");
    break;
}
