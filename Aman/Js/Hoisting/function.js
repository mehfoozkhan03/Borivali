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

