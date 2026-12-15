// Tasks 1–14: Native JavaScript
const members = [
  { name: "Rakesh Gupta", age: 20 },
  { name: "Yash Jangid", age: 40 },
  { name: "Firoz Khan", age: 41 },
  { name: "Amrit Srivastava", age: 17 },
  { name: "Chandraprakash Sharma" },
  { name: "Swpril Ahuja", age: 45 },
  { name: "Yogesh Khatri", age: 51 },
];

// 1. First names
const firstNames = members.map(({ name }) => name.trim().split(/\s+/)[0]);

// 2. Uppercase last names in the existing objects (in place)
members.forEach((member) => {
  const parts = member.name.trim().split(/\s+/);
  if (parts.length > 1) {
    parts[parts.length - 1] = parts[parts.length - 1].toUpperCase();
    member.name = parts.join(" ");
  }
});

// 3. Ages from 41 through 60, inclusive
const ages41To60 = members.filter(
  ({ age }) => age !== undefined && age >= 41 && age <= 60
);

// 4. Average of available ages only
const availableAges = members
  .map(({ age }) => age)
  .filter((age) => age !== undefined);
const averageAge =
  availableAges.reduce((sum, age) => sum + age, 0) / availableAges.length;

// 5. Person with maximum available age
const oldestMember = members
  .filter(({ age }) => age !== undefined)
  .reduce((oldest, member) => (member.age > oldest.age ? member : oldest));

// 6. Divide members into groups
const groups = members.reduce(
  (result, member) => {
    if (member.age === undefined) result.noage.push(member);
    else if (member.age < 35) result.young.push(member);
    else result.old.push(member);
    return result;
  },
  { young: [], old: [], noage: [] }
);

// 7. Insert into the same array instance at index 2
const insertedMember = { name: "New Member", age: 30 };
members.splice(2, 0, insertedMember);

// 8. Destructure first and second elements
const [firstMember, secondMember] = members;

// 9. New array with a new member at index 0
const memberAtStart = { name: "First Member", age: 25 };
const newMembersArray = [memberAtStart, ...members];

// 10. Extract object properties
const sampleMember = { name: "Anaya Mehta", age: 28, city: "Jaipur" };
const { name, age, city } = sampleMember;

// 11. Rename a property while destructuring
const { name: fullName } = sampleMember;

// 12. Destructure one property and collect the rest
const { city: homeCity, ...remainingDetails } = sampleMember;

// 13. Copy an object and override a property
const updatedMember = { ...sampleMember, age: 29 };

// 14a. Reduce an array
const numbers = [1, 2, 3, 4];
const numberSum = numbers.reduce((sum, number) => sum + number, 0);

// 14b. Reduce an object (through Object.entries)
const scores = { Rakesh: 80, Yash: 90, Firoz: 85 };
const totalScore = Object.entries(scores).reduce(
  (total, [, score]) => total + score,
  0
);

console.log({
  firstNames, ages41To60, averageAge, oldestMember, groups,
  firstMember, secondMember, newMembersArray, name, age, city,
  fullName, homeCity, remainingDetails, updatedMember, numberSum, totalScore,
});
