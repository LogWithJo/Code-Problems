// link: https://www.codewars.com/kata/54da5a58ea159efa38000836/train/typescript

/*
// Problem
Given an array of integers, find the one that appears an odd number of times.

There will always be only one integer that appears an odd number of times.

Examples
[7] should return 7, because it occurs 1 time (which is odd).
[0] should return 0, because it occurs 1 time (which is odd).
[1,1,2] should return 2, because it occurs 1 time (which is odd).
[0,1,0,1,0] should return 0, because it occurs 3 times (which is odd).
[1,2,2,3,3,3,4,3,3,3,2,2,1] should return 4, because it appears 1 time (which is odd).
*/

// Solution-1

type Tdatabase = { value: number; repitions: number }[];
function isRepited(number: number, database: Tdatabase) {
  if (!number || !database) return;
  return database.some(({ value }) => {
    return value === number;
  });
}
const isOdd = (num: number): boolean => num % 2 !== 0;

export const findOdd = (numbers: number[]): number | null => {
  if (!numbers) return null;
  const database: Tdatabase = [];
  numbers.forEach((number) => {
    const isFound = isRepited(number, database);
    if (isFound) {
      const index = database.findIndex(({ value }) => value === number);
      database[index].repitions += 1;
    } else if (!isFound) {
      database.push({ value: number, repitions: 1 });
    }
  });
  const [oddObjectOfRepitions] = database.filter(({ repitions }) =>
    isOdd(repitions),
  );
  console.log(database);
  return oddObjectOfRepitions.value;
};

console.log(findOdd([7]));
console.log(findOdd([1, 1, 2]));
console.log(findOdd([0]));
console.log(findOdd([1, 2, 2, 3, 3, 3, 4, 3, 3, 3, 2, 2, 1]));
