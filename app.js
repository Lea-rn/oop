/////// oop ====>  objected oriented programing

// const Person = function (name , birth){
//  ///// instances (propreties)
//  this.firstName = name ;
//  this.birthYear = birth ;

//  //////// dont do that :::
//  this.calcAge = function (){
//     console.log(2025 - this.birthYear)
//  }
// }

// Person.prototype.calcAge = function (){
//     console.log(2025 - this.birthYear)
// }

///// inhertance (wiratha) ;

// const human1 = new Person ("jessica" , 1993) ;
// const human2 = new Person ("peter" , 1990) ;
// const human3 = new Person ("mohamed" , 1998) ;

// console.log(human1 , human2 , human3)

// console.log(human1.calcAge())

////////////////// class declaration ///////////////////

// class Student {
//     constructor (name , birth ) {
//         this.firstName = name ;
//         this.birthYear = birth ;

//         /////// dont do that ::
//         // this.calcAge = function (){
//         //     console.log(2025 - this.birthYear)
//         // }

//     }

//     calcAge () {
//         console.log(2025 - this.birthYear)
//     }
// }

// const peter = new Student("peter" , 2000 )
// const jhon = new Student("jhon" , 2005 )
// console.log(peter , jhon)
// console.log(peter.calcAge())

/////////// oop challange correction ::::

const Car = function (make, speed) {
  this.make = make;
  this.speed = speed;
};

Car.prototype.accelerate = function () {
  // this.speed = this.speed + 10
  this.speed += 10;
  console.log(`the ${this.make} accelerate to ${this.speed} km/h`);
};

Car.prototype.break = function () {
  // this.speed = this.speed - 5 ;
  this.speed -= 5;
  console.log(`the ${this.make} slows down to ${this.speed} km/h`);
};

const car1 = new Car("BMW", 120);
const car2 = new Car("Mercedes", 95);

console.log(car1, car2);

car1.accelerate();
car1.accelerate();
car1.accelerate();
car1.accelerate();
car1.break();
