export {};

interface Member {
  name: string;
  age?: number;
}

interface GroupedMembers {
  young: Member[];
  old: Member[];
  noage: Member[];
}

const members: Member[] = [
  { name: 'Rakesh Gupta', age: 20 },
  { name: 'Yash Jangid', age: 40 },
  { name: 'Firoz Khan', age: 41 },
  { name: 'Amrit Srivastava', age: 17 },
  { name: 'Chandraprakash Sharma' },
  { name: 'Swpril Ahuja', age: 45 },
  { name: 'Yogesh Khatri', age: 51 },
];

// 1. Get an array of first names of everyone
const firstNames: string[] = members.map((member: Member) => member.name.split(' ')[0]);
console.log('1. First Names:', firstNames);

// 2. Convert everyone’s last names to UPPERCASE in the given array of objects
members.forEach((member: Member) => {
  const [firstName, ...rest] = member.name.split(' ');
  const lastName = rest.join(' ').toUpperCase();
  member.name = lastName ? `${firstName} ${lastName}` : firstName;
});
console.log('2. Uppercase Last Names (mutated):', members);

// 3. Get entries where age is between 41–60
const ageBetween41And60: Member[] = members.filter(
  (member: Member): boolean =>
    member.age !== undefined && member.age >= 41 && member.age <= 60
);
console.log('3. Age 41-60:', ageBetween41And60);

// 4. Get the average age
type MemberWithAge = Required<Member>;
const membersWithAge = members.filter(
  (member: Member): member is MemberWithAge => typeof member.age === 'number'
);
const averageAge: number =
  membersWithAge.reduce((sum: number, m: MemberWithAge) => sum + m.age, 0) /
  membersWithAge.length;
console.log('4. Average Age:', Number(averageAge.toFixed(2)));

// 5. Get the person with the maximum age
const oldestPerson: MemberWithAge = membersWithAge.reduce(
  (max: MemberWithAge, current: MemberWithAge) => (current.age > max.age ? current : max)
);
console.log('5. Oldest Person:', oldestPerson);

// 6. Divide persons into three groups
const groupedMembers: GroupedMembers = members.reduce<GroupedMembers>(
  (acc, member) => {
    if (member.age === undefined) {
      acc.noage.push(member);
    } else if (member.age < 35) {
      acc.young.push(member);
    } else {
      acc.old.push(member);
    }
    return acc;
  },
  { young: [], old: [], noage: [] }
);
console.log('6. Grouped Members:', groupedMembers);

// 7. Add a new member to the same members array instance at index 2
members.splice(2, 0, { name: 'Neha VERMA', age: 29 });
console.log('7. Inserted at index 2:', members);

// 8. Extract the first and second elements using destructuring
const [firstMember, secondMember]: Member[] = members;
console.log('8. First & Second:', { firstMember, secondMember });

// 9. Create a new array instance by adding a new member at index 0
const updatedMembers: Member[] = [{ name: 'Aarav MEHTA', age: 33 }, ...members];
console.log('9. New Array with index 0 added:', updatedMembers);

// 10. Extract properties of an object using destructuring
const sampleMember: Member = members[0];
const { name, age } = sampleMember;
console.log('10. Destructured properties:', { name, age });

// 11. Rename an extracted property of an object while destructuring
const { name: fullName, age: memberAge } = sampleMember;
console.log('11. Renamed properties:', { fullName, memberAge });

// 12. Destructure any property of an object and use spread to get remaining properties
const { name: extractedName, ...remainingProps } = sampleMember;
console.log('12. Rest properties:', { extractedName, remainingProps });

// 13. Create a new object by copying using spread, and override one property
const overriddenMember: Member = { ...sampleMember, age: 99 };
console.log('13. Overridden object copy:', overriddenMember);

// 14. Use the reduce function on both an array and an object
const totalAge: number = members.reduce((sum: number, m: Member) => sum + (m.age ?? 0), 0);

const groupSummary = (
  Object.entries(groupedMembers) as [keyof GroupedMembers, Member[]][]
).reduce<Record<keyof GroupedMembers, number>>(
  (acc, [groupName, list]) => {
    acc[groupName] = list.length;
    return acc;
  },
  { young: 0, old: 0, noage: 0 }
);
console.log('14. Reduce on Array & Object:', { totalAge, groupSummary });


