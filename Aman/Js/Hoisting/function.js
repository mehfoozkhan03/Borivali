// Arrow function
let obj = {
    name : "Aman", 
    greet1: () => { // arrow function accepts only block valuse
        console.log(this.name);
    },
};
obj.greet1()

