const _ = require('lodash');

const members = [
  { name: 'Rakesh Gupta', age: 20 },
  { name: 'Yash Jangid', age: 40 },
  { name: 'Firoz Khan', age: 41 },
  { name: 'Amrit Srivastava', age: 17 },
  { name: 'Chandraprakash Sharma' },
  { name: 'Swpril Ahuja', age: 45 },
  { name: 'Yogesh Khatri', age: 51 },
];

// 1. Get an array of first names of everyone
const firstNames = _.map(members, (member) => _.head(_.split(member.name, ' ')));
console.log('1. First Names:', firstNames);

// 2. Convert everyone’s last names to UPPERCASE in the given array of objects
_.forEach(members, (member) => {
  const parts = _.split(member.name, ' ');
  const firstName = _.head(parts);
  const lastName = _.toUpper(_.join(_.tail(parts), ' '));
  _.set(member, 'name', lastName ? `${firstName} ${lastName}` : firstName);
});
console.log('2. Uppercase Last Names (mutated):', members);

// 3. Get entries where age is between 41–60
const ageBetween41And60 = _.filter(
  members,
  (member) => _.isNumber(member.age) && _.inRange(member.age, 41, 61)
);
console.log('3. Age 41-60:', ageBetween41And60);

// 4. Get the average age
const membersWithAge = _.filter(members, (member) => _.isNumber(member.age));
const averageAge = _.meanBy(membersWithAge, 'age');
console.log('4. Average Age:', _.round(averageAge, 2));

// 5. Get the person with the maximum age
const oldestPerson = _.maxBy(membersWithAge, 'age');
console.log('5. Oldest Person:', oldestPerson);

// 6. Divide persons into three groups ('young', 'old', 'noage')
const groupedMembers = _.defaults(
  _.groupBy(members, (member) => {
    if (!_.isNumber(member.age)) return 'noage';
    return member.age < 35 ? 'young' : 'old';
  }),
  { young: [], old: [], noage: [] }
);
console.log('6. Grouped Members:', groupedMembers);

// 7. Add a new member to the same members array instance at index 2
members.splice(2, 0, { name: 'Neha VERMA', age: 29 });
console.log('7. Inserted at index 2:', members);

// 8. Extract the first and second elements using destructuring (with Lodash _.take)
const [firstMember, secondMember] = _.take(members, 2);
console.log('8. First & Second:', { firstMember, secondMember });

// 9. Create a new array instance by adding a new member at index 0
const updatedMembers = _.concat([{ name: 'Aarav MEHTA', age: 33 }], members);
console.log('9. New Array with index 0 added:', updatedMembers);

// 10. Extract properties of an object using destructuring
const sampleMember = _.first(members);
const { name, age } = sampleMember;
console.log('10. Destructured properties:', { name, age });

// 11. Rename an extracted property of an object while destructuring
const { name: fullName, age: memberAge } = sampleMember;
console.log('11. Renamed properties:', { fullName, memberAge });

// 12. Destructure any property of an object and use spread / _.omit for remaining properties
const { name: extractedName, ...remainingProps } = sampleMember;
// Lodash equivalent: const remainingProps = _.omit(sampleMember, ['name']);
console.log('12. Rest properties:', { extractedName, remainingProps });

// 13. Create a new object by copying using spread / _.assign, and override one property
const overriddenMember = _.assign({}, sampleMember, { age: 99 });
console.log('13. Overridden object copy:', overriddenMember);

// 14. Use the reduce function on both an array and an object
// 14a. _.reduce on an array
const totalAge = _.reduce(members, (sum, m) => sum + _.get(m, 'age', 0), 0);

// 14b. _.reduce on an object (Lodash _.reduce natively iterates over object key-value pairs)
const groupSummary = _.reduce(
  groupedMembers,
  (acc, list, groupName) => {
    acc[groupName] = _.size(list);
    return acc;
  },
  {}
);
console.log('14. Reduce on Array & Object:', { totalAge, groupSummary });