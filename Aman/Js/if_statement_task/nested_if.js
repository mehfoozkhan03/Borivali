// const validation = (flag) => {
//     return !flag;
// };

const ageCheck = (age, auth) => {
    // const value = validation(auth);

    if(age>18) {
        if (auth){
            return `the person is validate, good to go.`;
        } else {
            return `you are not authorized`;
        }
    } else {
        return `under age??`;
    }
};

const ans = ageCheck(24, true);
console.log("ans:",ans)