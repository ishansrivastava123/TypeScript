const a = 10;
console.log(a);
// alert(a);

let num: number = 1;
let str = <string>"Hello";

// -------------------------------

const arr: string[] = ["2", "1"];
const arr1: Array<string> = ["sdf"]

// const arr2: string [] | number [] = [1,3,"2"]; // It means, arr2 can be either completely string or completely number, not mix
const arr2: (string | number)[] = ["2", "1", 4];
const arr3: Array<string | number> = ["sdf", 1];

const tup: [number, string, boolean] = [12, "fii", true]; // This is tuple, an array of fixed size (3 here) with multi-typed values

// -------------------------------

type userName = string | number; // Type Alias (a name given to an existing type)
// OR specifically: 
type username1 = "Hi" | "Hello" | 1 | true; // Only these four values are allowed
let abc: userName = "Hi";

type fn = (m: string, n: number) => string;
const fun1: fn = (a, b) => {
    return (a + b);
}

type Obj = {
    height: number,
    weight: number,
    gender?: boolean // This is optional property, made by using '?'
}

let obj1: Obj = {
    height: 10,
    weight: 10,
    gender: true
}

// -------------------------------

interface interObj {
    height: number,
    weight: number,
    gender?: boolean
}

type fun = (m: number, n: number, l?: number) => void

interface newObj extends interObj {
    scholar: boolean
    func: fun
}

const alpha: newObj = {
    height: 100,
    weight: 50,
    scholar: true,
    func: (m, n, l = 1) => {
        console.log(m * n * l);
    }
}

alpha.func(5, 10, 2);

// -------------------------------

type restType = (...m: number[]) => number[]

const fun2: restType = (...m) => {
    console.log(m.reduce((total, current) => total + current, 0));
    return m;
}

fun2(1, 2, 3, 4);

function func1(n: number): number { // using function keyword
    return n;
}

const fn: restType = function (...n) {
    return n;
}

// -------------------------------

interface Product {
    name: string,
    location?: string,
    price: number,
    readonly id: string
}

type GetDataType = (product: Product) => void;

const getData: GetDataType = (product) => {
    console.log(product);
}

const ProductOne: Product = {
    name: "One",
    location: "Kanpur",
    price: 200,
    id: "ABCDEFGHIJ"
}

getData(ProductOne);

// -------------------------------

const errorHandler1 = () => { // type: never
    throw new Error;
}

const errorHandler2 = () => { // type: Error
    return new Error;
}

// -------------------------------

interface ProductType {
    name: string;
    price: number;
    stock: number;
    offer?: boolean;
}

interface ProductId {
    id: string;
}

class Player implements ProductType, ProductId {
    // private height;
    // public weight;
    // protected power;
    public readonly id: string;
    // public name: string;
    // public price: number;
    // public stock: number;
    // private offer: boolean;

    constructor(
        private height: number, 
        public weight: number,
        protected power: number,
        public name: string, 
        public price: number, 
        public stock: number, 
        // private offer: boolean
    ) {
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

    get getHeight(): number {
        return this.height;
    }

    set setHeight(h: number) {
        this.height = h;
    }
}

class Player2 extends Player {
    protected special: boolean;
    constructor(height: number, weight: number, power: number, speacial: boolean, name: string, price: number, stock: number) {
        super(height, weight, power, name, price, stock);
        this.special = speacial;
    }

    getSpecial = () => this.special;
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
const btn = <HTMLElement>document.getElementById("btn");
btn.onclick;

// const myImg = <HTMLImageElement>document.getElementById("myImg");
// const myImg = document.getElementById("myImg") as HTMLImageElement;
const myImg = document.querySelector("img")!;
myImg.src;

const form = document.getElementById("formId") as HTMLFormElement;
// const form = document.querySelector("form") as HTMLFormElement;
const input = <HTMLInputElement>document.querySelector("form > input");

form.onsubmit = (e: SubmitEvent) => {
    e.preventDefault();
    const val = Number(input.value);
    const para = <HTMLParagraphElement>document.createElement("p");
    para.textContent = (val + 20).toString();
    const body = document.querySelector("body")!;
    body.append(para);
}

interface Person1 {
    // name: string;
    // email: string; // Instead of individual type decleration, declare index signature as below OR use keyof
    [key: string]: string;
}

interface Person2 {
    name: string;
    email: string;
}

const objx: Person1 = {
    name: "IshanX",
    email: "ishanx@tartanhq.com"
}

const objy: Person2 = {
    name: "IshanY",
    email: "ishany@tartanhq.com"
}

// const getName = (): string => objx.name;

// const getEmail = (): string => objy.email;

const getValuex = (key: string): string => objx[key];
console.log(getValuex("lol")); // Parameters is just checked for the type to be string, not only the ones we've declared in the interface, which is incorrect

const getValuey = (key: keyof Person2): string => objy[key]; // This is the solution - keyof
console.log(getValuey("name"));

// In case the type / interface is imported from 3rd party, which doesn't give direct access, then use this combination - keyof typeof:
const getValuez = (key: keyof typeof objy): string => objy[key];

// -------------------------------
// Type Utility

// Partial<Type>
// Required<Type>
// Readonly<Type>
// Record<Keys, Type>
// Pick<Type, Keys>
// Omit<Type, Keys>
// Exclude<Type, ExcludedUnion>
// Extract<Type, Union>
// NonNullable<Type>
// Parameters<Type>
// ConstructorParameters<Type>
// ReturnType<Type>
// InstanceType<Type>

type User = {
    name: string;
    email?: string;
}

// Partial<Type> - makes all the properties optional
type UserPartial = Partial<User>;
const sample1: UserPartial = {
    name: "",
    email: ""
}

// Required<Type> - opposite of partial (makes all the properties mandatory)
type UserRequired = Required<User>;
const sample2: UserRequired = {
    name: "",
    email: ""
}

// Readonly<Type> - makes all the properties read-only
type UserReadonly = Readonly<User>;
const sample3: UserReadonly = {
    name: "",
    email: ""
}

// Record<Keys, Type> - object type whose property keys are Keys and whose property values are Type
type Username = "Ishan" | "Gulu";
type UserRecord = Record<Username, User>;
const sample4: UserRecord = {
    "Ishan": {
        name: "Ishan",
        email: "ishan@gmail.com"
    },
    "Gulu": {
        name: "Gulu",
        email: "gulu@gmail.com"
    }
}

// Pick<Type, Keys>
type UserPick = Pick<User, "name">;
const sample5: UserPick = {
    name: "Ishan"
}

// Omit<Type, Keys>
type OmitUser = Omit<User, "name">;
const sample6: OmitUser = {
    email: "ishan@gmail.com"
}

// Exclude<Type, ExcludedUnion> - Excludes the data type from the mentioned type
type MultiType = string | number | boolean | null | undefined;
type UserExclude = Exclude<MultiType, string>;

// Extract<Type, Union> - Grab only the data type from the mentioned type
type UserExtract = Extract<MultiType, string>;

// NonNullable<Type> - Omits the null and undefined types from the mentioned type
type UserNonNullable = NonNullable<MultiType>;

// Parameters<Type> - Constructs a tuple type from the types used in the parameters of a function type Type
const func = (a: number, b: string) => {
    return (a + b);
}
type FuncParameters = Parameters<typeof func>;

// ConstructorParameters<Type> - Constructs a tuple or array type from the types of a constructor function type
type FuncConstructorParameters = ConstructorParameters<typeof Player>;

// ReturnType<Type> - Constructs a type consisting of the return type of function Type
type FuncReturnType = ReturnType<typeof func>

// InstanceType<Type>
class SampleClass{
    constructor(public name: string, public age: number) {}
}

type FuncInstanceType = InstanceType<typeof SampleClass>;

const sample: FuncInstanceType = {
    name: "Ishu",
    age: 28
}

// -------------------------------
// Generics
// See line 11 for the first occurence of Generics example

const fun = (param: any): any => param; // 'param' could be anything, and hence the function call. So instead of using 'any' (which is a bad practice), use Generics
const funCall1 = fun(20);
// funCall1. // function call could not detect the type of returned value (which is any), so none of the methods show up on funCall1
const funCall2 = fun("Hi"); // 'fun' can take any value, but the function call could not detect the type of the returned value
const funCall3 = fun(true)

const funGen = <T>(n: T): T => n;
const funGenCall1 = funGen(20);
// funGenCall1. // Now 'funGenCall1' can detect the type of returned value, and hence the relevant methods shows up
const funGenCall2 = funGen("Hi"); // Generics still enables funGen to take several data types and returning them, but it detects the type
const funGenCall3 = funGen(true)

type Person = {
    name: string;
    age: number;
}

const personObj: Person = {
    name: "Ishu",
    age: 29
}

const response = funGen<Person>(personObj); // 'funGen' could take custom types as well, and this syntax is a good practice to explicitely mention the type, similar to line 11
// const response = funGen<string>(personObj); // This is invalid, as the type of the function call should be the one of the parameters, as defined for 'funGen'

// const multiGen = <T, U>(n: T, o: U): object => ({ n, o }) // Don't use ': object' return type as TS doesn't detect the return type this way
// const multiGen = <T, U>(n: T, o: U) => ({ n, o }) // Either omit the return type, or use ': {n, o}' or 
const multiGen = <T, U>(n: T, o: U): {n: T, o: U} => ({ n, o }) // Either omit the return type, or use ': {n, o}' or 
const multiGenCall = multiGen(20, "Hi");
// multiGenCall. // Now TS can detect the returned type

type userType1 = {
    name: string;
    age: number;
}

const user1: userType1 = {
    name: "Ishan",
    age: 29
}

type userType2 = {
    name: string;
    age: number;
    email: string;
}

const user2: userType2 = {
    name: "Ishan",
    age: 29,
    email: "ishan@tartanhq.com"
}

const genericFunction = <T, U extends T>(n: T, o: U): {n: T, o: U} => ({n, o});

const genFunc = genericFunction<userType1, userType2>(user1, user2);

type PersonType = {
    name: string;
    age: number;
}
const personArr: Array<PersonType> = [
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
]

const filterPersonByKey = <T, U extends keyof T>(
    arr: T[], 
    property: U, 
    value: T[U]
) => arr.filter((item) => item[property] === value);

const nameFiltered = filterPersonByKey<PersonType[], keyof PersonType>(personArr, "name", "Papa");
console.log(nameFiltered);
const ageFiltered = filterPersonByKey(personArr, "age", 29);
console.log(ageFiltered);