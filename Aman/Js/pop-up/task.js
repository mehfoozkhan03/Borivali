let ageValue = prompt("Enter age value");
let authValue = prompt("Enter auth Value");

const validation = (value) =>{
    let flag;
    if (value === "true"){
        flag = true;
    } else {
        flag = false;
    }
    return flag;
};


const ageCheck = (age, auth) => {
    const value = validation(auth);

    if(age>18) {
        if (value){
            return `the person is validate, good to go.`;
        } else {
            return `you are not authorized`;
        }
    } else {
        return `under age??`;
    }
};

const ans = ageCheck(ageValue, authValue);
alert(ans);
// confirm(ans);