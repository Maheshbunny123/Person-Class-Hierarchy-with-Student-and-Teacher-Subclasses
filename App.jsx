import React from "react";

// Base class for data (not a React component)
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  displayInfo() {
    return `Name: ${this.name}, Age: ${this.age}`;
  }
}

class Student extends Person {
  constructor(name, age, course) {
    super(name, age);
    this.course = course;
  }

  displayInfo() {
    return `${super.displayInfo()}, Course: ${this.course}`;
  }
}

class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  displayInfo() {
    return `${super.displayInfo()}, Subject: ${this.subject}`;
  }
}

// React Component to display Person info
const PersonCard = ({ person }) => {
  return (
    <div style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>
      <h3>{person.constructor.name}</h3>
      <p>{person.displayInfo()}</p>
    </div>
  );
};

// Main App component
const App = () => {
  const student1 = new Student("Mahesh", 21, "Computer Science");
  const teacher1 = new Teacher("Mr. Ramesh", 40, "Mathematics");

  return (
    <div>
      <h1>Person Hierarchy Demo</h1>
      <PersonCard person={student1} />
      <PersonCard person={teacher1} />
    </div>
  );
};

export default App;
