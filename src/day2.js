// DAY 2: OBJECTS & OBJECT METHODS
// Classwork: Student Records

// 1. Create a student profile object
const student = {
  firstName: "Flavia",
  lastName: "Ndahiro",
  age: 24,
  university: "Adventist University of Central Africa",
  course: "Computer Networking",
  year: 2,
  isEnrolled: true,
};

// 2. Access object properties
console.log("Student Profile:");
console.log("First Name:", student.firstName);
console.log("Last Name:", student.lastName);
console.log("Age:", student.age);
console.log("University:", student.university);
console.log("Course:", student.course);
console.log("Year:", student.year);
console.log("Currently Enrolled:", student.isEnrolled);

// 3. Add a new property
student.email = "flavia@example.com";

console.log("\nAfter adding email:");
console.log(student.email);

// 4. Update an existing property
student.year = 3;

console.log("\nAfter updating year:");
console.log(student.year);

// 5. Delete a property
delete student.isEnrolled;

console.log("\nAfter deleting isEnrolled:");
console.log(student);


// 6. Create an array of student objects
const students = [
  {
    id: 1,
    name: "Flavia",
    course: "Computer Networking",
    score: 85,
  },
  {
    id: 2,
    name: "Diane",
    course: "Software Development",
    score: 78,
  },
  {
    id: 3,
    name: "Eric",
    course: "Computer Networking",
    score: 92,
  },
  {
    id: 4,
    name: "Alice",
    course: "Cybersecurity",
    score: 67,
  },
];

// Display all students
console.log("\nAll Students:");
students.forEach((student) => {
  console.log(student.name, "-", student.course, "-", student.score);
});

// Find a student by name
const foundStudent = students.find((student) => student.name === "Eric");

console.log("\nFound Student:");
console.log(foundStudent);

// Filter students with scores of 80 or above
const highScoringStudents = students.filter((student) => student.score >= 80);

console.log("\nStudents scoring 80 or above:");
console.log(highScoringStudents);



// 7. Using Object methods

// Get all property names
console.log("\nStudent Property Names:");
console.log(Object.keys(student));

// Get all property values
console.log("\nStudent Property Values:");
console.log(Object.values(student));

// Get property names and values together
console.log("\nStudent Property Entries:");
console.log(Object.entries(student));



// 8. Reference vs. Copy

// Reference: both variables point to the same object
const originalStudent = {
  name: "Flavia",
  course: "Computer Networking",
  score: 85,
};

const referenceStudent = originalStudent;

referenceStudent.score = 95;

console.log("\nOriginal Student after reference update:");
console.log(originalStudent);

console.log("\nReference Student:");
console.log(referenceStudent);


// 9. Shallow Copy

const shallowOriginal = {
  name: "Flavia",
  course: "Computer Networking",
  score: 85,
  address: {
    city: "Kigali",
    country: "Rwanda",
  },
};

const shallowCopy = { ...shallowOriginal };

// Update a top-level property in the copied object
shallowCopy.score = 95;

// Update a nested property in the copied object
shallowCopy.address.city = "Huye";

console.log("\nShallow Copy - Original:");
console.log(shallowOriginal);

console.log("\nShallow Copy - Updated Copy:");
console.log(shallowCopy);

// 10. Deep Copy

const deepOriginal = {
  name: "Flavia",
  course: "Computer Networking",
  address: {
    city: "Kigali",
    country: "Rwanda",
  },
};

// Create a deep copy
const deepCopy = structuredClone(deepOriginal);

// Update the nested object in the copy
deepCopy.address.city = "Huye";

console.log("\nDeep Copy - Original:");
console.log(deepOriginal);

console.log("\nDeep Copy - Updated Copy:");
console.log(deepCopy);


// 11. Immutable Score Update

const scoreStudent = {
  name: "Flavia",
  course: "Computer Networking",
  score: 85,
};

// Create a new object with an updated score
function updateScore(student, newScore) {
  return {
    ...student,
    score: newScore,
  };
}

const updatedStudent = updateScore(scoreStudent, 95);

console.log("\nOriginal Student:");
console.log(scoreStudent);

console.log("\nUpdated Student:");
console.log(updatedStudent);


// Test updateScore with different scores
const secondUpdatedStudent = updateScore(scoreStudent, 100);

console.log("\nSecond Score Update:");
console.log(secondUpdatedStudent);

// Confirm the original object remains unchanged
console.log("\nOriginal Score After Updates:");
console.log(scoreStudent.score);
