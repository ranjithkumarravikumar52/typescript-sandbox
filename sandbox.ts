let myName: string = "bob";
let numberOfWheels: number = 4;
let isStudent: boolean = false;
let ages: number[] = [100, 101];
ages.push(1);

// custom object type definitions
type Address = {
  street: string;
  city: string;
  country: string;
};

type Person = {
  name: string;
  age: number;
  isStudent: boolean;
  address: Address; // nested custom object
};

let person1: Person = {
  name: "Ranjith",
  age: 33,
  isStudent: false,
  address: {
    street: "123 Street Dr",
    city: "Bestcity",
    country: "USA",
  },
};

let person2: Person = {
  name: "Ranjith",
  age: 33,
  isStudent: false,
  address: {
    street: "123 Street Dr",
    city: "Bestcity",
    country: "USA",
  },
};

let people: Person[] = [person1, person2];
