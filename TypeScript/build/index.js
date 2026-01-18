"use strict";
const a = 10;
console.log(a);
// alert(a);
let num = 1;
let str = "Hello";
// -------------------------------
const arr = ["2", "1"];
const arr1 = ["sdf"];
// const arr2: string [] | number [] = [1,3,"2"]; // It means, arr2 can be either completely string or completely number, not mix
const arr2 = ["2", "1", 4];
const arr3 = ["sdf", 1];
const tup = [12, "fii", true]; // This is tuple, an array of fixed size (3 here) with multi-typed values
let abc = "Hi";
const fun1 = (a, b) => {
    return (a + b);
};
let obj1 = {
    height: 10,
    weight: 10,
    gender: true
};
const alpha = {
    height: 100,
    weight: 50,
    scholar: true,
    func: (m, n, l = 1) => {
        console.log(m * n * l);
    }
};
alpha.func(5, 10, 2);
const fun2 = (...m) => {
    console.log(m.reduce((total, current) => total + current, 0));
    return m;
};
fun2(1, 2, 3, 4);
function func1(n) {
    return n;
}
const fn = function (...n) {
    return n;
};
const getData = (product) => {
    console.log(product);
};
const ProductOne = {
    name: "One",
    location: "Kanpur",
    price: 200,
    id: "ABCDEFGHIJ"
};
getData(ProductOne);
// -------------------------------
const errorHandler1 = () => {
    throw new Error;
};
const errorHandler2 = () => {
    return new Error;
};
class Player {
    // public name: string;
    // public price: number;
    // public stock: number;
    // private offer: boolean;
    constructor(height, weight, power, name, price, stock) {
        this.height = height;
        this.weight = weight;
        this.power = power;
        this.name = name;
        this.price = price;
        this.stock = stock;
        this.height = height;
        this.weight = weight;
        this.power = power;
        this.id = String(Math.random() * 100);
        this.name = name;
        this.price = price;
        this.stock = stock;
        // this.offer = offer;
    }
    // getHeight = () => this.height;
    get getHeight() {
        return this.height;
    }
    set setHeight(h) {
        this.height = h;
    }
}
class Player2 extends Player {
    constructor(height, weight, power, speacial, name, price, stock) {
        super(height, weight, power, name, price, stock);
        this.getSpecial = () => this.special;
        this.special = speacial;
    }
}
const p1 = new Player(150, 100, 500, "Ishu", 0, 100);
console.log("P1 height: ", p1.getHeight);
p1.setHeight = 250;
console.log("P1 new height: ", p1.getHeight);
const p2 = new Player2(150, 100, 500, true, "Ishan", 100, 10);
console.log(p2.getSpecial());
// -------------------------------
// Type Assertion
// const btn = document.getElementById("btn");
// btn?.onclick
// const btn = document.getElementById("btn")!;
// const btn = document.getElementById("btn") as HTMLElement;
const btn = document.getElementById("btn");
btn.onclick;
// const myImg = <HTMLImageElement>document.getElementById("myImg");
// const myImg = document.getElementById("myImg") as HTMLImageElement;
const myImg = document.querySelector("img");
myImg.src;
const form = document.getElementById("formId");
// const form = document.querySelector("form") as HTMLFormElement;
const input = document.querySelector("form > input");
form.onsubmit = (e) => {
    e.preventDefault();
    const val = Number(input.value);
    const para = document.createElement("p");
    para.textContent = (val + 20).toString();
    const body = document.querySelector("body");
    body.append(para);
};
const objx = {
    name: "IshanX",
    email: "ishanx@tartanhq.com"
};
const objy = {
    name: "IshanY",
    email: "ishany@tartanhq.com"
};
// const getName = (): string => objx.name;
// const getEmail = (): string => objy.email;
const getValuex = (key) => objx[key];
console.log(getValuex("lol")); // Parameters is just checked for the type to be string, not only the ones we've declared in the interface, which is incorrect
const getValuey = (key) => objy[key]; // This is the solution - keyof
console.log(getValuey("name"));
// In case the type / interface is imported from 3rd party, which doesn't give direct access, then use this combination - keyof typeof:
const getValuez = (key) => objy[key];
const sample1 = {
    name: "",
    email: ""
};
const sample2 = {
    name: "",
    email: ""
};
const sample3 = {
    name: "",
    email: ""
};
const sample4 = {
    "Ishan": {
        name: "Ishan",
        email: "ishan@gmail.com"
    },
    "Gulu": {
        name: "Gulu",
        email: "gulu@gmail.com"
    }
};
const sample5 = {
    name: "Ishan"
};
const sample6 = {
    email: "ishan@gmail.com"
};
// Parameters<Type> - Constructs a tuple type from the types used in the parameters of a function type Type
const func = (a, b) => {
    return (a + b);
};
// InstanceType<Type>
class SampleClass {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}
const sample = {
    name: "Ishu",
    age: 28
};
// -------------------------------
// Generics
// See line 11 for the first occurence of Generics example
const fun = (param) => param; // 'param' could be anything, and hence the function call. So instead of using 'any' (which is a bad practice), use Generics
const funCall1 = fun(20);
// funCall1. // function call could not detect the type of returned value (which is any), so none of the methods show up on funCall1
const funCall2 = fun("Hi"); // 'fun' can take any value, but the function call could not detect the type of the returned value
const funCall3 = fun(true);
const funGen = (n) => n;
const funGenCall1 = funGen(20);
// funGenCall1. // Now 'funGenCall1' can detect the type of returned value, and hence the relevant methods shows up
const funGenCall2 = funGen("Hi"); // Generics still enables funGen to take several data types and returning them, but it detects the type
const funGenCall3 = funGen(true);
const personObj = {
    name: "Ishu",
    age: 29
};
const response = funGen(personObj); // 'funGen' could take custom types as well, and this syntax is a good practice to explicitely mention the type, similar to line 11
// const response = funGen<string>(personObj); // This is invalid, as the type of the function call should be the one of the parameters, as defined for 'funGen'
// const multiGen = <T, U>(n: T, o: U): object => ({ n, o }) // Don't use ': object' return type as TS doesn't detect the return type this way
// const multiGen = <T, U>(n: T, o: U) => ({ n, o }) // Either omit the return type, or use ': {n, o}' or 
const multiGen = (n, o) => ({ n, o }); // Either omit the return type, or use ': {n, o}' or 
const multiGenCall = multiGen(20, "Hi");
const user1 = {
    name: "Ishan",
    age: 29
};
const user2 = {
    name: "Ishan",
    age: 29,
    email: "ishan@tartanhq.com"
};
const genericFunction = (n, o) => ({ n, o });
const genFunc = genericFunction(user1, user2);
const personArr = [
    {
        name: "Ishu",
        age: 29
    },
    {
        name: "Gulu",
        age: 29
    },
    {
        name: "Nara",
        age: 24
    },
    {
        name: "Mumma",
        age: 55
    },
    {
        name: "Papa",
        age: 60
    }
];
const filterPersonByKey = (arr, property, value) => arr.filter((item) => item[property] === value);
const nameFiltered = filterPersonByKey(personArr, "name", "Papa");
console.log(nameFiltered);
const ageFiltered = filterPersonByKey(personArr, "age", 29);
console.log(ageFiltered);
//# sourceMappingURL=index.js.map