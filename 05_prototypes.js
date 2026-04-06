// class Person {
//   constructor(first, last, age) {
//     this.firstName = first;
//     this.lastName = last;
//     this.age = age;
//   }
//   fullName() {
//     return this.firstName + " " + this.lastName;
//   }
// }

function Person(first, last, age) {
  this.firstName = first;
  this.lastName = last;
  this.age = age;
  this.fullName = function () {
    return this.firstName + " " + this.lastName;
  };
}

Person.prototype.String = function () {
  return "Bangladesh";
};

// const person1 = new Person("John", "Doe", 30);
// const person2 = new Person("Jane", "Smith", 25);

// console.log(person1.fullName());
// console.log(person2.fullName());

// Person.prototype.country = "Bangladesh";

// console.dir(Person);

// console.log(person1.country);

// console.log(Person.prototype);
// console.log(person1);
// console.log(person1.country);

const list = new String("Hello");

String.prototype.toUpperCase = function () {
  return "Bangladesh";
};
// console.dir(list);
// console.log(list.toUpperCase());
