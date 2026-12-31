// Arrow function
/* let obj = {
    name : "Aman", 
    greet1: () => { // arrow function accepts only block valuse
        console.log(this.name);
    },
};
obj.greet1() */



// name function

function myFunc() {
    let name = "Aman";
    // console.log("myFunc: ~name:", name);
    return name;
}

myFunc()
console.log("myFunc():", myFunc());
console.log("Hello Function");


// task 
let dawat = "veg_biriyani";

function myHome(food) {
    const response = amanHome(food);
    return response;
}

function amanHome(dawatfood) {
    const response = devHome(dawatfood);
    return `${response} and Aman`;
}

function devHome(items) {
    return `Thank you for ${items} from dev`;
}

const apna_admin = myHome(dawat);
console.log("apna_admin:", apna_admin)