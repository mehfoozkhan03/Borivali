// let name = "xyz";
// console.log("before update", name);
// name = name[0];
// name[0] = "z"; // typeError: cannnot assign to read only property '0' of string 'x'

// console.log("after update", name);


// let arr = ["name", "surname"];
// // arr[0] = aman;

// // arr = "somthing"

// let arr_1 = arr[0];
// arr_1 = ["hello"];

// console.log("arr", arr);
// console.log("arr_1", arr_1);




// object hole the key value pair concept
const obj = {
    name: "Aman",
    age: 22,
    hobbies: ["gaming","playing"],
    city:{
        Dream:"Ujjain",
        Current:"Mumbai",
    },
    passport: function valid(){
        return {result: undefined};
    },
};

console.log(obj)
// const ans = obj.passport()
// console.log(obj.passport()?.result ?? "invalid");


// let arr = [1,2,3,4,5]
// console.log(arr[0]);
// console.log(arr[1]);
// console.log(arr[2]);
// console.log(arr[3]);
// console.log(arr[4]);



// object
const data = process.argv[process.argv.length -1]
console.log("data:", data)

let obj1 = {
    name:"Aman",
    surname:"Gupta",
    age:21,
    married:false,
    hobbies:{
        childhood:["BGMI", "COD"]
        /* childhood :{
        indoor:[],
        outdoor:[]
        } */
    },
    passport:() => {
        return true
    }
}

console.log(obj1)

// crud

// read 
console.log(obj1["passport"]())

//insert
if (data){
    obj1.hobbies.childhood=[...obj1.hobbies.childhood,data]
} 

//update
obj1.age = 22,
console.log(obj1);

//delete
delete obj1.married
console.log(obj1);