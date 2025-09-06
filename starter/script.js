'use strict';

// const Person = function (firstName, birthYear) {
//     // console.log(this)
//     this.firstName = firstName;
//     this.birthYear = birthYear;
//     //Never do this
//     // this.calcAge = function () {
//     //     console.log(2025 - this.birthYear);
//     // }

// };

// const micheal = new Person('Micheal', 2004);
// console.log(micheal);

//1. New {} is created
//2. function is called, this = {}
//3. {} linked to prototype
//4. function automatically return {}

// const Reacher = new Person('Reacher', 2000);
// const Sara = new Person('Sara', 2002);
// console.log(Reacher, Sara);

// console.log(Reacher instanceof Person);

// // Prototypes
// console.log(Person.prototype);

// Person.prototype.calcAge = function () {
//     console.log(2025 - this.birthYear);
// };
// console.log(Person.prototype);

// Sara.calcAge();
// Reacher.calcAge();

// console.log(micheal.__proto__);
// console.log(micheal.__proto__ === Person.prototype);

// console.log(Person.prototype.isPrototypeOf(micheal));
// console.log(Person.prototype.isPrototypeOf(Sara));
// console.log(Person.prototype.isPrototypeOf(Person));

// .prototypeOfLinkedObjects

// Person.prototype.species = 'Homo Sapiens';
// console.log(micheal.species, Sara.species);
// console.log(micheal.hasOwnProperty('firstName'));
// console.log(micheal.hasOwnProperty('species'));
// console.log(micheal);

// const arr = [1, 2, 39, 1, 1, 5, 7, 7, 5];
// console.log(arr);
// console.log(arr.__proto__);
// console.log(arr.__proto__.__proto__);
// console.log(Array.prototype);
// console.log(arr.__proto__ === Array.prototype);

// Array.prototype.unique = function () {
//     return [... new Set(this)];
// }
// console.log(arr.unique());

// const h1 = document.querySelector('h1');
// console.dir(x => x + 1)


// Coding Challenge #1

/*
1. Use a constructor function to implement a Car. A car has a make and a speed property. The speed property is the current speed of the car in km/h;
2. Implement an 'accelerate' method that will increase the car's speed by 10, and log the new speed to the console;
3. Implement a 'brake' method that will decrease the car's speed by 5, and log the new speed to the console;
4. Create 2 car objects and experiment with calling 'accelerate' and 'brake' multiple times on each of them.

DATA CAR 1: 'BMW' going at 120 km/h
DATA CAR 2: 'Mercedes' going at 95 km/h

GOOD LUCK 😀
*/

// const Car = function (make, speed) {
//     this.make = make;
//     this.speed = speed;
// }

// Car.prototype.accelerate = function () {
//     this.speed += 10;
//     console.log(this.speed);
// }

// Car.prototype.brake = function () {
//     this.speed -= 5;
//     console.log(this.speed);
// }

// const BMW = new Car('BMW', 120);
// const Mercedes = new Car('Mercedes', 95);
// BMW.accelerate();
// BMW.accelerate();
// BMW.brake();
// BMW.accelerate();

// Mercedes.accelerate();
// Mercedes.brake();

//Class expression
// const PersonCl = class { }

//Class Declaration
// class PersonCl {
//     constructor(fullName, birthYear) {
//         this.fullName = fullName;
//         this.birthYear = birthYear;
//     }

//     //Methods will be added to .prototype property
//     calcAge() {
//         console.log(2025 - this.birthYear);
//     }
//     greet = function () {
//         console.log(`Hello ${this.firstName}`);
//     }

//     get age() {
//         return 2025 - this.birthYear
//     }

//     set fullName(name) {
//         if (name.includes(' ')) this._fullName = name;
//         else alert(`${name} is not a full name!`);
//     }

//     get fullName() {
//         return this._fullName;
//     }

//     static hey() {
//         console.log('hey');
//         console.log(this);
//     }
// }


// const micheal = new PersonCl('Micheal aa', 2004);
// console.log(micheal._fullName);

// PersonCl.hey();
// micheal.fullName('micko');
// console.log(micheal);
// micheal.calcAge();
// console.log(micheal.age);
// console.log(micheal.__proto__ === PersonCl.prototype);

// PersonCl.prototype.greet = function () {
//     console.log(`Hello ${this.firstName}`);
// }
// micheal.greet();

// 1. Classes are NOT hoisted
// 2. Classes are first-class Citizes
// 3. Classes are executed in strict mode

// const account = {
//     owner: 'jonas',
//     movements: [200, 530, 120, 300],

//     get latest() {
//         return this.movements.slice(-1).pop();
//     },

//     set latest(mov) {
//         this.movements.push(mov);
//     },


// }
// console.log(account.latest);

///////////////////////////////////////
// Coding Challenge #2
/*
1. Re-create challenge 1, but this time using an ES6 class;
2. Add a getter called 'speedUS' which returns the current speed in mi/h (divide by 1.6);
3. Add a setter called 'speedUS' which sets the current speed in mi/h (but converts it to km/h before storing the value, by multiplying the input by 1.6);
4. Create a new car and experiment with the accelerate and brake methods, and with the getter and setter.

DATA CAR 1: 'Ford' going at 120 km/h

GOOD LUCK 😀
*/
// class Car {
//     constructor(make, speed) {
//         this.make = make;
//         this.speed = speed;
//     }
//     get speedUs() {
//         return this.speed / 1.6;
//     }
//     set speedUs(speed) {
//         this.speed = speed * 1.6;
//     }
// }

// const ford = new Car('ford', 120);

// console.log(ford.speedUs);
// ford.speedUs = 1000;
// console.log(ford.speedUs);

// const Person = function (firstName, birthYear) {
//     this.firstName = firstName;
//     this.birthYear = birthYear;
// };
// Person.prototype.calcAge = function () {
//     console.log(2025 - this.birthYear);
// }

// const Student = function (firstName, birthYear, course) {
//     Person.call(this, firstName, birthYear);
//     this.course = course;
// }

//Linking prototype
// Student.prototype = Object.create(Person.prototype);

// Student.prototype.introduce = function () {
//     console.log(`My name is ${this.firstName} and I study ${this.course}`);
// }
// Student.prototype.calcAge = function () {
//     Person.prototype.calcAge.call(this);//Calling parent calcAge
//     console.log('This from child');
// }

// const mike = new Student('Mike', 2020, 'CS');
// console.log(mike.calcAge);
// mike.introduce();
// mike.calcAge();
// console.log(mike.__proto__);
// console.log(mike.__proto__.__proto__);


// console.log(mike instanceof Student);
// console.log(mike instanceof Person);


///////////////////////////////////////
// Coding Challenge #3

/*
1. Use a constructor function to implement an Electric Car (called EV) as a CHILD "class" of Car. Besides a make and current speed, the EV also has the current battery charge in % ('charge' property);
2. Implement a 'chargeBattery' method which takes an argument 'chargeTo' and sets the battery charge to 'chargeTo';
3. Implement an 'accelerate' method that will increase the car's speed by 20, and decrease the charge by 1%. Then log a message like this: 'Tesla going at 140 km/h, with a charge of 22%';
4. Create an electric car object and experiment with calling 'accelerate', 'brake' and 'chargeBattery' (charge to 90%). Notice what happens when you 'accelerate'! HINT: Review the definiton of polymorphism 😉

DATA CAR 1: 'Tesla' going at 120 km/h, with a charge of 23%

GOOD LUCK 😀
*/
// const Car = function (make, speed) {
//     this.make = make;
//     this.speed = speed;
// }
// const EV = function (make, speed, charge) {
//     Car.call(this, make, speed);
//     this.charge = charge;
// };

// //Link the prototype
// EV.prototype = Object.create(Car.prototype);

// EV.prototype.chargeBattery = function (chargeTo) {
//     this.charge = chargeTo;
// }

// EV.prototype.accelerate = function () {
//     this.speed += 20;
//     this.charge--;
//     console.log(`${this.make} is going at ${this.speed} km/h with a charge of ${this.charge}`)
// }

// const tesla = new EV('TESLA', 120, 23);
// tesla.chargeBattery(90);
// console.log(tesla);
// tesla.accelerate();



// class PersonCl {
//     constructor(fullName, birthYear) {
//         this.fullName = fullName;
//         this.birthYear = birthYear;
//     }

//     //Methods will be added to .prototype property
//     calcAge() {
//         console.log(2025 - this.birthYear);
//     }
//     greet = function () {
//         console.log(`Hello ${this.fullName}`);
//     }

//     get age() {
//         return 2025 - this.birthYear
//     }

//     set fullName(name) {
//         if (name.includes(' ')) this._fullName = name;
//         else alert(`${name} is not a full name!`);
//     }

//     get fullName() {
//         return this._fullName;
//     }

//     static hey() {
//         console.log('hey');
//         console.log(this);
//     }
// }

// class StudentCl extends PersonCl {
//     constructor(fullName, birthYear, course) {
//         // Always needs to happen first!
//         super(fullName, birthYear);
//         this.course = course;
//     }
//     introduce() {
//         console.log('introduce in child');
//     }
//     calcAge() {
//         console.log('calc age in child ');
//     }
// }

// const martha = new StudentCl('martha j', 2004, 'cs');

// console.log(martha);
// martha.calcAge();
// martha.greet();
// martha.introduce();
// martha.calcAge();

//////////////////////////////////////////////
// Encapsulation: Private Class Fields and Methods

// 1. Public Fields
// 2. Private Fields
// 3. public Methods
// 4. Private Methods
//STATIC version of these 4

// class Account {
//     locale = navigator.language;
//     bank = 'Bankist';
//     #movements = [];
//     #pin;
//     constructor(owner, current, pin) {
//         this.owner = owner;
//         this.current = current;
//         this.#pin = pin;

//         console.log(`Thanks for opening an account, ${owner}`);
//     }

//     getMovements() {
//         return this.#movements;
//         // Not chainable
//     }

//     deposite(val) {
//         this.#movements.push(val);
//         return this;
//     }

//     withdraw(val) {
//         this.deposite(-val);
//         return this;
//     }

//     #approveLoan(val) {
//         // Fake method
//         return true;
//     }

//     RequestLoan(val) {
//         if (this.#approveLoan(val)) {
//             this.deposite(val);
//             console.log(`Loan approved`);
//         }
//         return this;
//     }
//     static #test() {
//         return true;
//     }
// }

// const acc1 = new Account('Micheal', 'EUR', 1111);
// acc1.movements.push(250);
// acc1.movements.push(-150);
// acc1.deposite(250);
// acc1.withdraw(150);
// acc1.RequestLoan(1000); 
// acc1.approveLoan(1000);
// acc1.movements = [];
// console.log(acc1);
// console.log(acc1.pin);
// const movements = acc1
//     .deposite(300)
//     .withdraw(100)
//     .withdraw(50)
//     .RequestLoan(25000)
//     .withdraw(4000)
//     .getMovements();
// console.log(movements);

// console.log(Account.test());


///////////////////////////////////////
// Coding Challenge #4

/* 
1. Re-create challenge #3, but this time using ES6 classes: create an 'EVCl' child class of the 'CarCl' class
2. Make the 'charge' property private;
3. Implement the ability to chain the 'accelerate' and 'chargeBattery' methods of this class, and also update the 'brake' method in the 'CarCl' class. They experiment with chining!

DATA CAR 1: 'Rivian' going at 120 km/h, with a charge of 23%

GOOD LUCK 😀
*/

class CarCl {
    constructor(make, speed) {
        this.make = make;
        this.speed = speed;
    }
}

class EVCl extends CarCl {
    #charge;

    constructor(make, speed, charge) {
        super(make, speed);
        this.#charge = charge;
    }

    changeBattery(chargeTo) {
        this.#charge = chargeTo;
    }

    accelerate() {
        this.speed += 20;
        this.#charge--;
        console.log(`${this.make} is going at ${this.speed} km/h with a charge of ${this.#charge}`)
    }
}

const Rivian = new EVCl('Rivian', 120, 23);
console.log(Rivian);