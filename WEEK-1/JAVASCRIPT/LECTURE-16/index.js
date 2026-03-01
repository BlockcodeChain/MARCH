'use strict';

// =====================================================
//  OOP IN JAVASCRIPT - SIMPLE DATA
//  Bilkul simple language, noob-friendly!
// =====================================================

const DATA = [
  {
    topic: "OOP Kya Hota Hai?",
    emoji: "🏠",
    qs: [
      {
        q: "OOP (Object-Oriented Programming) kya hai?",
        level: "easy",
        tag: "Basics",
        explain: "OOP ek tarika hai code likhne ka. Isme hum sab kuch <strong>Objects</strong> ki tarah sochte hain.\n\nJaise real life mein ek <strong>Car</strong> object hoti hai — uske paas properties hoti hain (color, speed) aur kaam karne ke tarike hote hain (start, stop). OOP mein hum bhi aisa hi banate hain code mein.",
        analogy: "Socho tum ek Blueprint bana rahe ho ek Car ka. Us Blueprint se tum 100 gaadiyaan bana sakte ho — sab alag alag color ki, alag speed ki. Yeh Blueprint hi OOP mein <strong>Class</strong> hai, aur har gaadi ek <strong>Object</strong> hai.",
        points: [
          "<strong>Object</strong> = Real world ki cheez (Car, Person, Bank Account)",
          "<strong>Class</strong> = Object banane ka blueprint/template",
          "<strong>4 pillars:</strong> Encapsulation, Abstraction, Inheritance, Polymorphism",
          "Code reuse hota hai — ek baar likho, baar baar use karo",
        ],
        code: `// Class = Blueprint
class Car {
  constructor(color, brand) {
    this.color = color;   // property
    this.brand = brand;   // property
  }

  // Method = kaam karne ka tarika
  start() {
    return this.brand + " start ho gayi!";
  }

  describe() {
    return "Yeh " + this.color + " " + this.brand + " hai";
  }
}

// Object banao class se
const car1 = new Car("red", "Honda");
const car2 = new Car("blue", "Toyota");

console.log(car1.start());      // Honda start ho gayi!
console.log(car2.describe());   // Yeh blue Toyota hai
console.log(car1.color);        // red`,
        gotcha: "Car ek Class hai (blueprint). car1 ek Object hai (actual cheez). Dono alag alag hain! <code>new</code> keyword se object banta hai class se.",
      },
      {
        q: "Class aur Object mein kya fark hai?",
        level: "easy",
        tag: "Basics",
        explain: "<strong>Class</strong> ek template ya blueprint hota hai. Khud koi actual cheez nahi hoti.\n\n<strong>Object</strong> us template se bana hua actual item hota hai. Iska real existence hota hai memory mein.",
        analogy: "📐 Class = Makan ka Naksha (blueprint). Ek baar naksha banao.\n🏠 Object = Actual Makan. Ek naksha se 10 makan bana sakte ho!\n\nHar makan alag hoga — alag address, alag color — lekin structure same hoga.",
        points: [
          "<strong>Class</strong> ek baar define hoti hai",
          "<strong>Object</strong> class se <code>new</code> keyword se banta hai",
          "Ek class se kai saare objects ban sakte hain",
          "Har object ki apni values hoti hain (alag color, alag naam)",
        ],
        code: `// CLASS = Blueprint (ek baar)
class Student {
  constructor(name, marks) {
    this.name  = name;
    this.marks = marks;
  }

  result() {
    if (this.marks >= 33) {
      return this.name + " PASS hai! 🎉";
    }
    return this.name + " FAIL hai 😢";
  }
}

// OBJECTS = Students (kai saare)
const s1 = new Student("Rahul", 75);
const s2 = new Student("Priya", 28);
const s3 = new Student("Amit",  50);

console.log(s1.result()); // Rahul PASS hai! 🎉
console.log(s2.result()); // Priya FAIL hai 😢
console.log(s3.result()); // Amit PASS hai! 🎉

// Har object alag hai
console.log(s1.name);  // Rahul
console.log(s2.name);  // Priya`,
        gotcha: "Yeh mat karo: <code>Student.result()</code> — yeh galat hai! Method object pe call hota hai: <code>s1.result()</code>",
      },
      {
        q: "Constructor kya hota hai?",
        level: "easy",
        tag: "Basics",
        explain: "<strong>Constructor</strong> ek special function hota hai jo tab automatically call hota hai jab hum <code>new</code> se object banate hain.\n\nIska kaam hota hai object ki starting values set karna. JavaScript mein hamesha naam <code>constructor</code> hi hota hai.",
        analogy: "Jab tumhe school mein admit kiya gaya, toh pehle ek form bhara gaya — naam, class, roll number. Yeh form fill karna hi Constructor ka kaam hai. Jab bhi koi naya student aata hai, form fill hota hai.",
        points: [
          "Constructor automatically call hota hai <code>new</code> pe",
          "Har class mein sirf <strong>ek</strong> constructor hota hai",
          "Constructor ka naam hamesha <code>constructor</code> hi hota hai",
          "Agar constructor nahi likha toh JavaScript khud ek blank constructor bana deta hai",
        ],
        code: `class Person {
  constructor(name, age) {
    // Jab new Person() likhoge, yeh chalega
    this.name = name;   // value store karo
    this.age  = age;
    console.log(name + " ka object ban gaya!");
  }

  greet() {
    return "Hello! Main " + this.name + " hoon, " + this.age + " saal ka";
  }
}

// new likhte hi constructor chalta hai
const p1 = new Person("Rahul", 20);
// Console: "Rahul ka object ban gaya!"

const p2 = new Person("Priya", 22);
// Console: "Priya ka object ban gaya!"

console.log(p1.greet()); // Hello! Main Rahul hoon, 20 saal ka
console.log(p2.age);     // 22`,
        gotcha: "Constructor mein <code>return</code> mat likho. Automatically object return hota hai. Agar koi primitive value return ki (jaise string/number) toh ignore ho jaati hai.",
      },
    ]
  },
  {
    topic: "4 Pillars of OOP",
    emoji: "🏛️",
    qs: [
      {
        q: "Encapsulation kya hai? (Pehla Pillar)",
        level: "easy",
        tag: "Encapsulation",
        explain: "<strong>Encapsulation</strong> ka matlab hai — data ko andar chupaao, bahar sirf zaroorat ki cheezein dikhao.\n\nJaise tum medicine ki bottle mein dawa band karke rakhte ho — andar kya hai yeh kisi ko directly access nahi karna chahiye, sirf proper tarike se (spoon se) lena chahiye.",
        analogy: "ATM Machine socho:\n💳 Tum sirf card daalo aur PIN daalo\n❌ Tumhe andar ke circuit board ko chhune ki zaroorat nahi\n✅ ATM ki internal wiring hide hai — yeh Encapsulation hai!\n\nBank account ka balance direct mat badhao, deposit() method use karo.",
        points: [
          "Data ko <strong>private</strong> rakho (<code>#</code> se)",
          "Bahar se data sirf <strong>methods</strong> ke through access hona chahiye",
          "Isse accidental changes se data safe rehta hai",
          "Private field: <code>#balance</code> — class ke bahar accessible nahi",
        ],
        code: `class BankAccount {
  // # lagao = private (bahar se access nahi)
  #balance = 0;
  #owner;

  constructor(owner, startBalance) {
    this.#owner   = owner;
    this.#balance = startBalance;
  }

  // Method se paise daalo
  deposit(amount) {
    if (amount <= 0) {
      return "Amount sahi nahi hai!";
    }
    this.#balance = this.#balance + amount;
    return "Deposit hua: ₹" + amount;
  }

  // Method se paise nikalo
  withdraw(amount) {
    if (amount > this.#balance) {
      return "Balance nahi hai!";
    }
    this.#balance = this.#balance - amount;
    return "Withdrawal: ₹" + amount;
  }

  // Sirf dekhne ke liye (read-only)
  get balance() {
    return "Balance: ₹" + this.#balance;
  }
}

const acc = new BankAccount("Rahul", 1000);
console.log(acc.deposit(500));    // Deposit hua: ₹500
console.log(acc.withdraw(200));   // Withdrawal: ₹200
console.log(acc.balance);         // Balance: ₹1300

// Yeh karo toh ERROR aayega:
// console.log(acc.#balance);     // ❌ SyntaxError!`,
        gotcha: "<code>#balance</code> aur <code>_balance</code> mein fark hai! <code>#</code> truly private hai (error aata hai). <code>_balance</code> sirf convention hai — koi bhi access kar sakta hai.",
      },
      {
        q: "Abstraction kya hai? (Doosra Pillar)",
        level: "easy",
        tag: "Abstraction",
        explain: "<strong>Abstraction</strong> ka matlab hai — complexity chupaao, simple interface dikhao.\n\nUser ko nahi pata andar kya ho raha hai, bas unhe simple buttons milte hain. Andar ka complex kaam chupaao.",
        analogy: "Car chalate waqt:\n🚗 Tum sirf steering ghumate ho, accelerator dabate ho\n❌ Tumhe nahi pata engine mein fuel kaise jaata hai\n✅ Engine ki complexity hide hai — yeh Abstraction hai!\n\nTumne <code>console.log()</code> likha — andar kya hua pata nahi, par kaam ho gaya!",
        points: [
          "Complex internal logic chupaao",
          "User ko sirf <strong>simple methods</strong> do",
          "Encapsulation aur Abstraction saath chalta hai",
          "<code>throw new Error()</code> se abstract methods banao",
        ],
        code: `class CoffeeMachine {
  // Yeh sab chupaao (complex internal logic)
  #waterLevel = 100;
  #coffeeStock = 50;
  #isHeating = false;

  // Private helper methods (user ko nahi dikhne chahiye)
  #heatWater() {
    this.#isHeating = true;
    // ... complex heating logic
    this.#isHeating = false;
  }

  #checkIngredients() {
    if (this.#waterLevel < 10) return false;
    if (this.#coffeeStock < 5) return false;
    return true;
  }

  // User ko sirf YEH dikhao (simple interface)
  makeCoffee(type) {
    if (!this.#checkIngredients()) {
      return "Refill karo pehle!";
    }
    this.#heatWater();
    this.#waterLevel  -= 10;
    this.#coffeeStock -= 5;
    return type + " coffee ready! ☕";
  }

  addWater(amount) {
    this.#waterLevel += amount;
    return "Paani daal diya!";
  }
}

const machine = new CoffeeMachine();

// Simple use karo — andar kya ho raha hai pata nahi
console.log(machine.makeCoffee("Latte"));   // Latte coffee ready! ☕
console.log(machine.makeCoffee("Black"));   // Black coffee ready! ☕
console.log(machine.addWater(50));          // Paani daal diya!`,
        gotcha: "Abstraction = <strong>KAYA</strong> dikhao (interface). Encapsulation = <strong>DATA</strong> chupaao. Dono alag hain lekin saath kaam karte hain.",
      },
      {
        q: "Inheritance kya hai? (Teesra Pillar)",
        level: "medium",
        tag: "Inheritance",
        explain: "<strong>Inheritance</strong> ka matlab hai — ek class doosri class ke properties aur methods le sakti hai.\n\nParent class ke saare features child class ko milte hain. Child class apne naye features bhi add kar sakti hai.\n\n<code>extends</code> keyword use hota hai inheritance ke liye.",
        analogy: "👨 Papa ke paas: ghar, car, aadat kaam karne ki\n👦 Beta inherit karta hai: papa wali sab cheezein\n👦 Beta adds: apna mobile, apni naukri\n\nBeta (Child Class) = Papa ki saari cheezein + apni nayi cheezein",
        points: [
          "<code>extends</code> se inheritance hoti hai",
          "Child class mein <code>super()</code> zaroor likhna — parent constructor call karta hai",
          "Child class parent ke sabhi methods use kar sakti hai",
          "Child class apne methods bhi add kar sakti hai",
        ],
        code: `// Parent Class (Baap)
class Animal {
  constructor(name) {
    this.name = name;
  }

  eat() {
    return this.name + " khaana kha raha hai 🍖";
  }

  sleep() {
    return this.name + " so raha hai 💤";
  }
}

// Child Class (extends = inherit)
class Dog extends Animal {
  constructor(name, breed) {
    super(name); // Pehle parent ka constructor call karo!
    this.breed = breed;
  }

  // Naya method (sirf Dog mein)
  bark() {
    return this.name + " bol raha hai: Woof! 🐕";
  }
}

class Cat extends Animal {
  constructor(name) {
    super(name);
  }

  meow() {
    return this.name + " bol raha hai: Meow! 🐱";
  }
}

const dog = new Dog("Tommy", "Labrador");
const cat = new Cat("Kitty");

// Parent ke methods inherit hue
console.log(dog.eat());   // Tommy khaana kha raha hai 🍖
console.log(cat.sleep()); // Kitty so raha hai 💤

// Apne methods
console.log(dog.bark());  // Tommy bol raha hai: Woof! 🐕
console.log(cat.meow());  // Kitty bol raha hai: Meow! 🐱`,
        gotcha: "<code>super()</code> bhool gaye? JavaScript Error dega: <em>\"Must call super constructor before accessing 'this'\"</em>. Child constructor mein <code>super()</code> PEHLI LINE mein likho!",
      },
      {
        q: "Polymorphism kya hai? (Chautha Pillar)",
        level: "medium",
        tag: "Polymorphism",
        explain: "<strong>Polymorphism</strong> = Poly (many) + Morph (forms) = Kai roop.\n\nEk hi method ka naam alag alag classes mein alag alag kaam karta hai. Jab child class parent ke method ko apne hisaab se badal de, use <strong>Method Overriding</strong> kehte hain.",
        analogy: "Sabse simple example:\n🔊 <code>speak()</code> method sab mein hai\n🐕 Dog ka speak() = \"Woof!\"\n🐱 Cat ka speak() = \"Meow!\"\n🐄 Cow ka speak() = \"Moo!\"\n\nSame method name, alag behaviour — yahi Polymorphism hai!",
        points: [
          "Same method naam — alag alag behaviour",
          "Child class parent ke method ko <strong>override</strong> kar sakta hai",
          "<code>super.method()</code> se parent ka method call kar sakte ho",
          "JavaScript mein automatically sahi method call hota hai",
        ],
        code: `class Shape {
  area() {
    return "Area calculate nahi hua";
  }

  describe() {
    return "Main " + this.constructor.name
           + " hoon, mera area = " + this.area();
  }
}

class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }

  // Override kiya parent ka area()
  area() {
    return (3.14 * this.radius * this.radius).toFixed(2);
  }
}

class Rectangle extends Shape {
  constructor(width, height) {
    super();
    this.width  = width;
    this.height = height;
  }

  // Override kiya parent ka area()
  area() {
    return this.width * this.height;
  }
}

class Triangle extends Shape {
  constructor(base, height) {
    super();
    this.base   = base;
    this.height = height;
  }

  area() {
    return (0.5 * this.base * this.height);
  }
}

// Polymorphism in action!
const shapes = [
  new Circle(5),
  new Rectangle(4, 6),
  new Triangle(3, 8),
];

// Same method call, alag result
shapes.forEach(shape => {
  console.log(shape.describe());
});
// Main Circle hoon, mera area = 78.50
// Main Rectangle hoon, mera area = 24
// Main Triangle hoon, mera area = 12`,
        gotcha: "Agar child class mein method nahi likha toh parent ka method chalta hai. Override tabhi hota hai jab child mein SAME naam ka method likho.",
      },
    ]
  },
  {
    topic: "this Keyword",
    emoji: "👆",
    qs: [
      {
        q: "this keyword kya hota hai?",
        level: "medium",
        tag: "this",
        explain: "<strong>this</strong> ka matlab hai — <em>\"yeh wala object\"</em>.\n\nJab tum kisi object ke andar hote ho, <code>this</code> us object ko refer karta hai. Isse tumhare methods khud ke data tak pahunch sakte hain.",
        analogy: "Socho tum school mein ho aur teacher poochhe \"Apna naam batao\".\nTum kahoge \"Mera naam Rahul hai\" — yahan <strong>Mera</strong> = <code>this</code>\n\nMera = Is waqt jo main hoon (current object)\nRahul.naam = this.name jab Rahul object chala raha ho",
        points: [
          "Class ke andar <code>this</code> = current object",
          "<code>this.name</code> = is object ka name property",
          "Har object ke liye <code>this</code> alag hoga",
          "Arrow function mein <code>this</code> thoda alag behave karta hai (advanced topic)",
        ],
        code: `class Student {
  constructor(name, marks) {
    // 'this' = jo object ban raha hai abhi
    this.name  = name;   // is object ka name
    this.marks = marks;  // is object ka marks
  }

  showInfo() {
    // this.name = is wale student ka naam
    return "Naam: " + this.name + ", Marks: " + this.marks;
  }

  isPass() {
    // this.marks = is wale student ke marks
    if (this.marks >= 33) {
      return this.name + " pass hai ✅";
    }
    return this.name + " fail hai ❌";
  }
}

const rahul = new Student("Rahul", 75);
const priya = new Student("Priya", 25);

// Jab rahul.showInfo() call hota hai:
// this = rahul object
console.log(rahul.showInfo()); // Naam: Rahul, Marks: 75

// Jab priya.showInfo() call hota hai:
// this = priya object
console.log(priya.showInfo()); // Naam: Priya, Marks: 25

console.log(rahul.isPass());   // Rahul pass hai ✅
console.log(priya.isPass());   // Priya fail hai ❌`,
        gotcha: "Yeh galti mat karna:\n<code>const fn = rahul.showInfo</code> aur phir <code>fn()</code> — ab <code>this</code> undefined ho jaayega! Method ko object ke saath hi call karo: <code>rahul.showInfo()</code>",
      },
      {
        q: "static keyword kya hai?",
        level: "medium",
        tag: "Static",
        explain: "<strong>static</strong> matlab — yeh method ya property class ki hai, kisi object ki nahi.\n\nNormal method: <code>object.method()</code> — object se call\nStatic method: <code>ClassName.method()</code> — directly class se call\n\nStatic methods ko object banane ki zaroorat nahi hoti.",
        analogy: "School ka example:\n👨‍🏫 Teacher (Static): School ki property hai — teacher ko kisi ek student ki zaroorat nahi, school mein hain\n👦 Student (Normal): Har student ka apna rollNo, name hota hai\n\n<code>School.getStudentCount()</code> = Static (school ke baare mein info)\n<code>student1.getMarks()</code> = Normal (us specific student ki info)",
        points: [
          "<code>static</code> method class se call hota hai, object se nahi",
          "Static method mein <code>this</code> class ko refer karta hai",
          "Utility functions ke liye use karo",
          "Object banaye bina use kar sakte ho",
        ],
        code: `class MathHelper {
  // Static methods — object banane ki zaroorat nahi
  static add(a, b) {
    return a + b;
  }

  static multiply(a, b) {
    return a * b;
  }

  static square(n) {
    return n * n;
  }

  static isEven(n) {
    return n % 2 === 0;
  }
}

// Direct class se call karo (new nahi banaya)
console.log(MathHelper.add(5, 3));        // 8
console.log(MathHelper.multiply(4, 7));   // 28
console.log(MathHelper.square(6));        // 36
console.log(MathHelper.isEven(10));       // true

// Counter example with static
class User {
  static count = 0; // static property

  constructor(name) {
    this.name = name;
    User.count++; // har naye user pe count badhao
  }

  static getCount() {
    return "Total users: " + User.count;
  }
}

const u1 = new User("Rahul");
const u2 = new User("Priya");
const u3 = new User("Amit");

console.log(User.getCount()); // Total users: 3`,
        gotcha: "Static method mein <code>this.name</code> nahi likh sakte — koi object nahi hai! Wahan <code>ClassName.property</code> likhna padega, jaise <code>User.count</code>",
      },
    ]
  },
  {
    topic: "Getters & Setters",
    emoji: "🔧",
    qs: [
      {
        q: "Getter aur Setter kya hote hain?",
        level: "easy",
        tag: "get/set",
        explain: "<strong>Getter</strong>: Jab tum property read karo toh code chalega.\n<strong>Setter</strong>: Jab tum property mein value daalo toh code chalega.\n\nInse tum property access pe validation, calculation automatically kar sakte ho.",
        analogy: "ATM machine:\n👀 <strong>Getter</strong> = Balance check karna — ATM balance dikhata hai (lekin direct nahi deta)\n✏️ <strong>Setter</strong> = PIN set karna — ATM check karta hai: 4 digit hai? Sahi format hai? Tab hi set karta hai\n\nBina getter/setter ke koi bhi direct balance badal sakta tha!",
        points: [
          "<code>get</code> keyword likhte hain getter ke liye",
          "<code>set</code> keyword likhte hain setter ke liye",
          "Getter mein <code>return</code> zaroor hona chahiye",
          "Setter mein ek hi parameter hota hai (naya value)",
        ],
        code: `class Person {
  #firstName;
  #lastName;
  #age;

  constructor(firstName, lastName, age) {
    this.#firstName = firstName;
    this.#lastName  = lastName;
    this.age = age; // setter use ho raha hai!
  }

  // GETTER: fullName automatically calculate karo
  get fullName() {
    return this.#firstName + " " + this.#lastName;
  }

  // GETTER: age padhne ke liye
  get age() {
    return this.#age;
  }

  // SETTER: age set karne se pehle validate karo
  set age(value) {
    if (value < 0) {
      console.log("Age negative nahi ho sakti!");
      return;
    }
    if (value > 150) {
      console.log("Itni umra nahi hoti!");
      return;
    }
    this.#age = value;
  }
}

const p = new Person("Rahul", "Sharma", 25);

// Getter: property jaisi lagg rahi hai, par code chal raha hai
console.log(p.fullName);  // Rahul Sharma
console.log(p.age);       // 25

// Setter: validate karta hai
p.age = 30;               // ✅ Set ho gaya
p.age = -5;               // ❌ "Age negative nahi ho sakti!"
p.age = 200;              // ❌ "Itni umra nahi hoti!"

console.log(p.age);       // 30 (wahi rehta hai)`,
        gotcha: "Getter ko method ki tarah mat call karo! <code>p.fullName</code> likhna hai, <code>p.fullName()</code> nahi — getter property ki tarah access hota hai.",
      },
    ]
  },
  {
    topic: "Prototype & Chain",
    emoji: "🔗",
    qs: [
      {
        q: "Prototype kya hota hai? (Simple explanation)",
        level: "medium",
        tag: "Prototype",
        explain: "JavaScript mein har object ke paas ek <strong>prototype</strong> hota hai — ek parent object jisse wo methods aur properties inherit karta hai.\n\nJab tum koi property ya method dhundhte ho, JavaScript pehle object mein dekhta hai. Nahi mila? Prototype mein dekhta hai. Wahan bhi nahi? Prototype ke prototype mein. Yeh hai <strong>Prototype Chain</strong>.",
        analogy: "Socho ek family tree:\n👴 Dada = Object.prototype (sabka ancestor)\n👨 Papa = Animal.prototype\n👦 Tum = dog object\n\nKoi cheez dhundh rahe ho:\n1. Pehle khud mein dekho (own properties)\n2. Nahi mila → Papa mein dekho (Animal.prototype)\n3. Nahi mila → Dada mein dekho (Object.prototype)\n4. Nahi mila → null (end of chain)",
        points: [
          "Har object ka ek prototype (parent) hota hai",
          "Method dhundha nahi? Chain mein upar jaata hai",
          "<code>Object.getPrototypeOf(obj)</code> se prototype dekho",
          "Class ke methods automatically prototype pe jaate hain — memory save!",
        ],
        code: `// Normal method kahan store hota hai?
class Animal {
  constructor(name) {
    this.name = name; // YEH object pe store hoga
  }

  // YEH prototype pe store hoga (saare objects share karenge)
  speak() {
    return this.name + " bol raha hai";
  }
}

const cat = new Animal("Kitty");
const dog = new Animal("Tommy");

// Prototype chain dekho
console.log(cat.speak()); // Kitty bol raha hai
console.log(dog.speak()); // Tommy bol raha hai

// Kya speak() object pe hai ya prototype pe?
console.log(cat.hasOwnProperty("name"));   // true  (object pe hai)
console.log(cat.hasOwnProperty("speak"));  // false (prototype pe hai!)

// Prototype dekho
console.log(Object.getPrototypeOf(cat) === Animal.prototype); // true

// Prototype chain:
// cat --> Animal.prototype --> Object.prototype --> null

// Sab objects ko toString() kahan se mila?
console.log(cat.toString()); // [object Object]
// toString() Object.prototype pe hai! Chain mein milta hai.`,
        gotcha: "Prototype chain ko modify mat karo! Kabhi mat likhna: <code>Object.prototype.myFunc = ...</code> — isse sab objects affect honge poore program mein!",
      },
      {
        q: "super keyword kya karta hai?",
        level: "medium",
        tag: "Inheritance",
        explain: "<strong>super</strong> parent class ko refer karta hai.\n\n<code>super()</code> — parent ka constructor call karta hai (child constructor mein pehle likhna zaroori hai)\n\n<code>super.method()</code> — parent ka koi bhi method call karta hai",
        analogy: "Ghar ki recipe:\n👩‍🍳 Maa ki recipe (Parent class): Base curry banao\n👨‍🍳 Beta (Child class): Maa wali curry banao (<code>super.cook()</code>) + upar se cheese daalo\n\n<code>super()</code> = \"Pehle maa wala kaam karo\"\n<code>super.cook()</code> = \"Maa wala method use karo\"",
        points: [
          "<code>super()</code> parent constructor hai — child mein PEHLE likhna ZAROORI",
          "<code>super.methodName()</code> parent ka method call karta hai",
          "<code>super()</code> ke bina <code>this</code> use karo toh error aayega",
          "Static method mein bhi <code>super.staticMethod()</code> kaam karta hai",
        ],
        code: `class Vehicle {
  constructor(brand, speed) {
    this.brand = brand;
    this.speed = speed;
  }

  describe() {
    return this.brand + " ki speed hai " + this.speed + " km/h";
  }

  move() {
    return this.brand + " chal raha hai!";
  }
}

class Car extends Vehicle {
  constructor(brand, speed, doors) {
    // ZAROORI: super() pehle
    super(brand, speed);
    this.doors = doors;
  }

  describe() {
    // super.describe() = parent ka describe() call karo
    const parentInfo = super.describe();
    // Phir apni info add karo
    return parentInfo + " aur " + this.doors + " doors hain";
  }

  honk() {
    return this.brand + ": Beep Beep! 🚗";
  }
}

class ElectricCar extends Car {
  constructor(brand, speed, doors, range) {
    super(brand, speed, doors); // Car ka constructor
    this.range = range;
  }

  describe() {
    return super.describe() + " (Electric, range: " + this.range + "km)";
  }
}

const car     = new Car("Honda", 120, 4);
const tesla   = new ElectricCar("Tesla", 200, 4, 500);

console.log(car.describe());
// Honda ki speed hai 120 km/h aur 4 doors hain

console.log(tesla.describe());
// Tesla ki speed hai 200 km/h aur 4 doors hain (Electric, range: 500km)

console.log(tesla.move());  // Tesla chal raha hai! (Vehicle se inherit)`,
        gotcha: "Common mistake: <code>super()</code> bhool jaana ya baad mein likhna. Agar <code>super()</code> se pehle <code>this</code> use karo toh error aata hai: <code>ReferenceError: Must call super constructor</code>",
      },
    ]
  },
  {
    topic: "Design Patterns",
    emoji: "🎨",
    qs: [
      {
        q: "Singleton Pattern kya hai?",
        level: "hard",
        tag: "Pattern",
        explain: "<strong>Singleton</strong> = Sirf ek instance bano. Jab bhi naya object banana chahte ho, wahi purana object de do.\n\nKuch cheezein hoti hain jinhe ek baar hi banana chahiye — database connection, app settings, etc.",
        analogy: "Desh mein ek hi Prime Minister hota hai!\n👨‍💼 Pehli baar PM banao → naaya PM bana\n👨‍💼 Dobaara PM maango → wahi purana PM milega\n\nChaahe kitni baar bhi maango — PM ek hi hoga!",
        points: [
          "Sirf ek instance hona chahiye puri application mein",
          "Doosri baar banane ki koshish karo → same instance milega",
          "Use karo: Database connection, App Config, Logger",
          "<code>static</code> variable mein instance store karo",
        ],
        code: `class AppSettings {
  // static: class ka variable (saare share karenge)
  static #instance = null;

  #settings = {};

  constructor() {
    // Agar pehle se bana hua hai toh wahi do
    if (AppSettings.#instance) {
      return AppSettings.#instance;
    }

    // Pehli baar — default settings set karo
    this.#settings = {
      theme: "dark",
      language: "hindi",
      fontSize: 16
    };

    // Store kar lo
    AppSettings.#instance = this;
  }

  get(key) {
    return this.#settings[key];
  }

  set(key, value) {
    this.#settings[key] = value;
    return this;
  }
}

// Pehli baar banaya
const settings1 = new AppSettings();
settings1.set("theme", "light");

// Doosri baar banane ki koshish
const settings2 = new AppSettings();

// Dono same hain!
console.log(settings1 === settings2);      // true ← same object!
console.log(settings2.get("theme"));       // "light" ← change tha!

// Proof: ek change dono mein dikhta hai
settings1.set("language", "english");
console.log(settings2.get("language"));    // "english"`,
        gotcha: "Singleton ka zyada use mat karo! Yeh global state banata hai jo testing mein problem deta hai. Sirf tab use karo jab truly ek hi instance chahiye.",
      },
      {
        q: "Factory Pattern kya hai?",
        level: "hard",
        tag: "Pattern",
        explain: "<strong>Factory Pattern</strong> mein ek function objects banata hai — tum directly <code>new</code> nahi use karte.\n\nFactory decide karta hai konsa type ka object banana hai based on input. Consumer ko class ka naam nahi pata hona chahiye.",
        analogy: "Pizza shop:\n🍕 Tum bol do: \"Veg Pizza chahiye\"\n👨‍🍳 Factory (chef) decide karta hai: VegPizza class use karo\n\nTumhe pata nahi andar kya ho raha — bas pizza mil gaya!\nYehi Factory Pattern hai.",
        points: [
          "Ek function/method objects create karta hai",
          "Consumer ko class ka naam nahi pata hota",
          "Type based on input decide hota hai",
          "Code maintainable rehta hai — ek jagah se objects bante hain",
        ],
        code: `// Different types of notifications
class EmailNotification {
  send(msg) {
    return "📧 Email bheja: " + msg;
  }
}

class SMSNotification {
  send(msg) {
    return "📱 SMS bheja: " + msg;
  }
}

class WhatsAppNotification {
  send(msg) {
    return "💬 WhatsApp bheja: " + msg;
  }
}

// FACTORY — objects banane ka factory
class NotificationFactory {
  static create(type) {
    if (type === "email") {
      return new EmailNotification();
    }
    if (type === "sms") {
      return new SMSNotification();
    }
    if (type === "whatsapp") {
      return new WhatsAppNotification();
    }
    throw new Error("Unknown type: " + type);
  }
}

// Use karo — class naam yaad rakhne ki zaroorat nahi
const notif1 = NotificationFactory.create("email");
const notif2 = NotificationFactory.create("sms");
const notif3 = NotificationFactory.create("whatsapp");

console.log(notif1.send("Order shipped!"));
// 📧 Email bheja: Order shipped!

console.log(notif2.send("OTP: 1234"));
// 📱 SMS bheja: OTP: 1234

console.log(notif3.send("Hello!"));
// 💬 WhatsApp bheja: Hello!`,
        gotcha: "Factory pattern tab helpful hai jab tumhare paas multiple types hain. Simple case ke liye directly <code>new</code> use karo — Factory mein overengineer mat karo.",
      },
      {
        q: "Observer Pattern kya hai?",
        level: "hard",
        tag: "Pattern",
        explain: "<strong>Observer Pattern</strong>: Ek object change hota hai → saare interested log automatically notify ho jaate hain.\n\nYeh YouTube subscribe jaisa hai. Jab channel mein video aata hai, saare subscribers ko notification milti hai.",
        analogy: "YouTube Channel:\n📺 Channel (Subject) = Jo change hota hai\n🔔 Subscribers (Observers) = Jo notify hona chahte hain\n\n✅ Subscribe karo → notifications milenge\n❌ Unsubscribe karo → band ho gayi\n📢 Video aaya → saare subscribers ko bataya",
        points: [
          "<strong>Subject</strong> = Jo changes hota hai (store, channel)",
          "<strong>Observer</strong> = Jo notify hona chahta hai",
          "<code>subscribe()</code> se add karo, <code>unsubscribe()</code> se hatao",
          "<code>notify()</code> se saare observers ko batao",
        ],
        code: `class YouTubeChannel {
  #name;
  #subscribers = []; // saare subscribers yahan

  constructor(name) {
    this.#name = name;
  }

  // Subscribe karo
  subscribe(callback) {
    this.#subscribers.push(callback);
    console.log("Ek naya subscriber aaya! Total: " + this.#subscribers.length);
  }

  // Video upload karo — saare ko notify karo
  uploadVideo(title) {
    console.log("\n🎥 New Video: " + title);
    // Saare subscribers ko batao
    this.#subscribers.forEach(callback => {
      callback(this.#name, title);
    });
  }
}

// Channel banao
const channel = new YouTubeChannel("Tech with Rahul");

// Subscribers
const subscriber1 = (channel, video) => {
  console.log("  🔔 Rahul ko mila: '" + video + "' - " + channel + " se");
};

const subscriber2 = (channel, video) => {
  console.log("  🔔 Priya ko mila: '" + video + "' - " + channel + " se");
};

// Subscribe
channel.subscribe(subscriber1);
channel.subscribe(subscriber2);

// Video upload karo — dono ko notification milegi
channel.uploadVideo("OOP in JavaScript - Part 1");
// 🔔 Rahul ko mila: 'OOP in JavaScript - Part 1'
// 🔔 Priya ko mila: 'OOP in JavaScript - Part 1'

channel.uploadVideo("Arrays in JS");
// 🔔 Rahul ko mila: 'Arrays in JS'
// 🔔 Priya ko mila: 'Arrays in JS'`,
        gotcha: "Subscribers ko clean up karna zaruri hai! Agar unsubscribe nahi kiya toh <strong>memory leak</strong> ho sakta hai — functions memory mein rehte hain unnecessarily.",
      },
    ]
  },
  {
    topic: "Interview Questions",
    emoji: "🎯",
    qs: [
      {
        q: "Interview mein poochha: 'this' kab undefined hota hai?",
        level: "hard",
        tag: "Interview",
        explain: "<code>this</code> undefined hota hai jab method ko object se alag karke call karo (strict mode mein). Yeh ek bahut common interview question hai!\n\nSolution: Arrow function use karo ya <code>.bind()</code> use karo.",
        analogy: "Rahul apne ghar (object) mein rehta hai toh uska address (this) pata hota hai.\nLekin agar Rahul ghar se bahar nikal jaaye aur pooche \"Mera address kya hai?\" → pata nahi! (this = undefined)\n\n<code>bind()</code> = Rahul ka address card de do jo hamesha saath rahe",
        points: [
          "Method ko variable mein store karo → <code>this</code> lost ho jaata hai",
          "Arrow function mein <code>this</code> parent scope ka hota hai (never lost)",
          "<code>.bind(obj)</code> se permanently <code>this</code> set karo",
          "Event listeners mein yeh problem common hai",
        ],
        code: `class Timer {
  constructor(name) {
    this.name = name;
    this.count = 0;
  }

  // Problem: this lost ho jaata hai
  startWrong() {
    // setTimeout mein regular function — this undefined!
    setTimeout(function() {
      this.count++; // ❌ ERROR: cannot read 'count' of undefined
      console.log(this.name + ": " + this.count);
    }, 1000);
  }

  // Fix 1: Arrow function use karo (best way)
  startArrow() {
    setTimeout(() => {
      this.count++; // ✅ Arrow function mein this = Timer object
      console.log(this.name + ": " + this.count);
    }, 1000);
  }

  // Fix 2: .bind() use karo
  startBind() {
    setTimeout(function() {
      this.count++;
      console.log(this.name + ": " + this.count);
    }.bind(this), 1000); // ✅ this permanently bind kar diya
  }
}

const t = new Timer("Countdown");
t.startArrow(); // 1 second baad: "Countdown: 1"

// LOST this example:
const obj = {
  name: "Rahul",
  greet() { return "Hello " + this.name; }
};

const fn = obj.greet;    // method alag kar liya
console.log(fn());       // ❌ undefined ya error

const boundFn = obj.greet.bind(obj); // bind karo
console.log(boundFn());  // ✅ "Hello Rahul"`,
        gotcha: "<code>this</code> ka problem tab hota hai jab: setTimeout, setInterval, event listeners, ya kisi aur function mein method pass karo. Solution: hamesha arrow function use karo class methods mein.",
      },
      {
        q: "instanceof aur typeof mein kya fark hai?",
        level: "medium",
        tag: "Interview",
        explain: "<strong>typeof</strong>: Basic type batata hai (string, number, object, function)\n<strong>instanceof</strong>: Batata hai kya koi object kisi class ka instance hai\n\nDono alag purpose ke liye hain!",
        analogy: "<code>typeof</code> = Type ID card — bata do tum kaun ho broadly: Insaan, Jaanwar, Gadget?\n<code>instanceof</code> = Specific check — kya yeh banda XYZ Company ka employee hai? <em>Specifically</em>?",
        points: [
          "<code>typeof null</code> = <code>'object'</code> — yeh JavaScript ka famous bug hai!",
          "<code>typeof function(){}</code> = <code>'function'</code>",
          "<code>instanceof</code> prototype chain check karta hai",
          "Array check karne ke liye <code>Array.isArray()</code> use karo",
        ],
        code: `// typeof — basic type check
console.log(typeof "hello");        // "string"
console.log(typeof 42);             // "number"
console.log(typeof true);           // "boolean"
console.log(typeof undefined);      // "undefined"
console.log(typeof null);           // "object" ← FAMOUS BUG!
console.log(typeof {});             // "object"
console.log(typeof []);             // "object" (array bhi object hai!)
console.log(typeof function(){});   // "function"

// instanceof — specific class check
class Animal {}
class Dog extends Animal {}
class Cat extends Animal {}

const dog = new Dog();

console.log(dog instanceof Dog);     // true
console.log(dog instanceof Animal);  // true  (inherit kiya!)
console.log(dog instanceof Cat);     // false
console.log(dog instanceof Object);  // true  (sab objects Object ke hain)

// Array check karna?
const arr = [1, 2, 3];
console.log(typeof arr);            // "object" (misleading!)
console.log(arr instanceof Array);  // true ✅
console.log(Array.isArray(arr));    // true ✅ (best way)

// null check karna?
const x = null;
console.log(x === null);            // true ✅ (sahi tarika)
// typeof x === 'object' use mat karo null ke liye!`,
        gotcha: "Interview mein poocha jaayega: <code>typeof null</code> kya return karta hai? Answer: <code>'object'</code> — yeh JavaScript ka ek old bug hai jo fix nahi hua compatibility ke liye.",
      },
      {
        q: "Method Chaining kya hota hai?",
        level: "medium",
        tag: "Interview",
        explain: "<strong>Method Chaining</strong> mein har method <code>this</code> return karta hai — jisse tum ek ke baad ek method call kar sakte ho ek hi line mein.\n\nJQuery, Lodash mein yeh bahut use hota hai. Code readable banta hai.",
        analogy: "Burger order karna:\n❌ Without chaining:\n<code>order.addBun()</code>\n<code>order.addPatty()</code>\n<code>order.addCheese()</code>\n\n✅ With chaining:\n<code>order.addBun().addPatty().addCheese()</code>\n\nPadh ke lag raha hai: bun daalo, phir patty, phir cheese!",
        points: [
          "Har chainable method <code>return this</code> karta hai",
          "Ek line mein multiple operations",
          "Code zyada readable lagta hai",
          "jQuery, Lodash, query builders mein yeh pattern hota hai",
        ],
        code: `class Pizza {
  constructor(size) {
    this.size  = size;
    this.base  = "plain";
    this.toppings = [];
    this.extraCheese = false;
  }

  // Har method 'this' return karta hai
  setBase(base) {
    this.base = base;
    return this; // ← yahi key hai!
  }

  addTopping(topping) {
    this.toppings.push(topping);
    return this; // ← chain continue karne ke liye
  }

  withCheese() {
    this.extraCheese = true;
    return this;
  }

  // Terminal method — yahan chain khatam
  build() {
    let desc = this.size + " pizza";
    desc += " with " + this.base + " base";
    if (this.toppings.length) {
      desc += ", toppings: " + this.toppings.join(", ");
    }
    if (this.extraCheese) desc += " + extra cheese 🧀";
    return desc;
  }
}

// Method Chaining — padh ke samajh aata hai!
const order = new Pizza("Large")
  .setBase("wheat")
  .addTopping("mushroom")
  .addTopping("onion")
  .addTopping("capsicum")
  .withCheese()
  .build();

console.log(order);
// Large pizza with wheat base, toppings: mushroom, onion, capsicum + extra cheese 🧀`,
        gotcha: "Agar koi method <code>return this</code> bhool jaaye toh agla method <code>undefined</code> pe call hoga aur error aayega. Har chainable method mein <code>return this</code> zaroori hai!",
      },
    ]
  }
];

// =====================================================
//  STATE
// =====================================================
let mastered     = new Set(JSON.parse(localStorage.getItem('oop_mastered2') || '[]'));
let activeTab    = 'All';
let searchText   = '';
let currentIdx   = -1;

const allQs = DATA.flatMap((t, ti) =>
  t.qs.map((q, qi) => ({ ...q, topicName: t.topic, topicEmoji: t.emoji, ti, qi }))
);

function save() {
  localStorage.setItem('oop_mastered2', JSON.stringify([...mastered]));
}

// =====================================================
//  STATS
// =====================================================
function updateStats() {
  const total = allQs.length;
  const done  = mastered.size;
  const pct   = total ? Math.round(done / total * 100) : 0;
  document.getElementById('prog-bar').style.width = pct + '%';
  document.getElementById('prog-text').textContent = done + ' / ' + total + ' done';
}

// =====================================================
//  TABS
// =====================================================
function renderTabs() {
  const wrap = document.getElementById('tabs');
  const list = ['All', ...DATA.map(t => t.emoji + ' ' + t.topic)];
  wrap.innerHTML = list.map(t => {
    const active = (t === 'All' ? activeTab === 'All' : t.includes(activeTab.replace(/^.* /, '')));
    return `<button class="tab${active ? ' active' : ''}" data-t="${t}">${t}</button>`;
  }).join('');
  wrap.querySelectorAll('.tab').forEach(btn => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.t;
      wrap.querySelectorAll('.tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderMain();
    });
  });
}

// =====================================================
//  MAIN
// =====================================================
function renderMain() {
  const el  = document.getElementById('main');
  const q   = searchText.toLowerCase();
  const filtered = DATA
    .filter(t => activeTab === 'All' || activeTab.includes(t.topic))
    .map(t => ({
      ...t,
      qs: t.qs.filter(item =>
        !q || item.q.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q) ||
        item.explain.toLowerCase().includes(q)
      )
    }))
    .filter(t => t.qs.length > 0);

  if (!filtered.length) {
    el.innerHTML = `<div class="empty">😕 Kuch nahi mila "<strong>${searchText}</strong>" ke liye</div>`;
    return;
  }

  el.innerHTML = filtered.map((topic, i) => `
    <div class="topic-block">
      <div class="topic-title-row">
        <span class="topic-emoji">${topic.emoji}</span>
        <span class="topic-name">${topic.topic}</span>
        <span class="topic-badge">${topic.qs.length} questions</span>
      </div>
      <div class="cards">
        ${topic.qs.map((item, qi) => {
          const idx = allQs.findIndex(q => q.q === item.q);
          const done = mastered.has(item.q);
          return `
            <div class="card${done ? ' done' : ''}" data-idx="${idx}" style="animation-delay:${qi * 50}ms">
              <span class="card-level ${item.level}">${item.level}</span>
              <div class="card-q">${item.q}</div>
              <div class="card-bottom">
                <span class="card-tag">#${item.tag}</span>
                <span class="card-open">Dekho →</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `).join('');

  el.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => openPopup(+card.dataset.idx));
  });
}

// =====================================================
//  POPUP
// =====================================================
function openPopup(idx) {
  currentIdx = idx;
  const item = allQs[idx];
  if (!item) return;

  document.getElementById('ptag').textContent    = '#' + item.tag + ' · ' + item.level;
  document.getElementById('pq').textContent       = item.q;
  document.getElementById('pexplain').innerHTML   = item.explain.replace(/\n/g, '<br>');
  document.getElementById('panalogy').innerHTML   = item.analogy.replace(/\n/g, '<br>');

  const ul = document.getElementById('ppoints');
  ul.innerHTML = item.points.map(p => `<li>${p}</li>`).join('');

  document.getElementById('pcode').innerHTML = hljs(item.code);

  const gw = document.getElementById('pgotcha-wrap');
  if (item.gotcha) {
    gw.style.display = '';
    document.getElementById('pgotcha').innerHTML = item.gotcha;
  } else {
    gw.style.display = 'none';
  }

  refreshDoneBtn(item.q);
  document.getElementById('overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  document.getElementById('popup').scrollTop = 0;
}

function refreshDoneBtn(q) {
  const btn = document.getElementById('done-btn');
  if (mastered.has(q)) {
    btn.textContent = '🎉 Ho Gaya Mastered!';
    btn.classList.add('marked');
  } else {
    btn.textContent = '✅ Samajh Aa Gaya!';
    btn.classList.remove('marked');
  }
}

function closePopup() {
  document.getElementById('overlay').classList.remove('open');
  document.body.style.overflow = '';
}

// =====================================================
//  SIMPLE SYNTAX HIGHLIGHT
// =====================================================
function hljs(code) {
  return code
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/(\/\/[^\n]*)/g, '<span class="ccm">$1</span>')
    .replace(/(`[^`\n]*`)/g, '<span class="cs">$1</span>')
    .replace(/('[^'\n]*')/g, '<span class="cs">$1</span>')
    .replace(/("[^"\n]*")/g, '<span class="cs">$1</span>')
    .replace(/\b(class|extends|constructor|return|new|this|super|static|get|set|if|else|for|while|const|let|var|function|async|await|of|in|throw|try|catch|null|undefined|true|false|import|export|default)\b/g, '<span class="ck">$1</span>')
    .replace(/\b(\d+\.?\d*)\b/g, '<span class="cn">$1</span>');
}

// =====================================================
//  EVENTS
// =====================================================
document.getElementById('x-btn').addEventListener('click', closePopup);
document.getElementById('overlay').addEventListener('click', e => {
  if (e.target === document.getElementById('overlay')) closePopup();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closePopup();
  if (currentIdx >= 0 && e.key === 'ArrowRight') navigate(1);
  if (currentIdx >= 0 && e.key === 'ArrowLeft')  navigate(-1);
});

document.getElementById('pprev').addEventListener('click', () => navigate(-1));
document.getElementById('pnext').addEventListener('click', () => navigate(1));

function navigate(dir) {
  const next = currentIdx + dir;
  if (next >= 0 && next < allQs.length) openPopup(next);
}

document.getElementById('done-btn').addEventListener('click', () => {
  if (currentIdx < 0) return;
  const q = allQs[currentIdx].q;
  mastered.has(q) ? mastered.delete(q) : mastered.add(q);
  save();
  updateStats();
  refreshDoneBtn(q);
  renderMain();
});

document.getElementById('copybtn').addEventListener('click', async function() {
  if (currentIdx < 0) return;
  try {
    await navigator.clipboard.writeText(allQs[currentIdx].code);
    this.textContent = '✅ Copied!';
    this.classList.add('copied');
    setTimeout(() => { this.textContent = '📋 Copy'; this.classList.remove('copied'); }, 2000);
  } catch(e) { this.textContent = 'Copy error'; }
});

document.getElementById('search').addEventListener('input', e => {
  searchText = e.target.value.trim();
  renderMain();
});

// =====================================================
//  INIT
// =====================================================
function init() {
  updateStats();
  renderTabs();
  renderMain();
}

document.addEventListener('DOMContentLoaded', init);