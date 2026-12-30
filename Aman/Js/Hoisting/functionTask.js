let dawat = "veg_biriyani";

const myHome = (food) => {
    const response = amanHome(food);
    return response;
};

const amanHome = (dawatfood) => {
    const response = devHome(dawatfood);
    return `${response} and Aman`;
};

const devHome = (items) => {
    return `Thank you for ${items} from dev`;
};

const apna_admin = myHome(dawat);
console.log("apna_admin:", apna_admin)