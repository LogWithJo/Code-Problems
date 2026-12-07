// link: https://www.codewars.com/kata/54da5a58ea159efa38000836/train/typescript

import { benchMark } from './benchMarks';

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

// I need first to indetify every number in the given array
// then I need to calculate the repitions of every number
// then return the first number

type Tdatabase = { value: number; repitions: number }[];
function isRepited(number: number, database: Tdatabase) {
  if (!number || !database) return;
  return database.some(({ value }) => {
    return value === number;
  });
}
const isOdd = (num: number): boolean => num % 2 !== 0;

export const findOddV1 = (numbers: number[]): number | null => {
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
  return oddObjectOfRepitions.value;
};

// Solution-2

export function findOddV2(numbers: number[]): number | null {
  const isOdd = (n: number) => n % 2 !== 0;
  // indetify numbers in the arrray
  const numbersIndetified: {
    number: number;
    repitions: number;
    isOddRepitions: boolean;
  }[] = Array.from(new Set(numbers)).map((number: number) => {
    // calculate every number repitions
    const repitionNum = numbers.filter((num) => num === number).length;
    return {
      number,
      repitions: repitionNum,
      isOddRepitions: isOdd(repitionNum),
    };
  });
  // return odd one value
  return (
    numbersIndetified.filter((num) => num.isOddRepitions)[0]?.number ?? null
  );
}

// Solution-3

// 1 => [1,1,1,1].length => old or not

export const findOddV3 = (numbers: number[]) =>
  numbers.find(
    (number) => numbers.filter((num) => num === number).length % 2 !== 0,
  );

// Solution-4

console.log(benchMark('findOddV1', () => findOddV1([1, 2, 1])));
console.log(benchMark('findOddV2', () => findOddV2([1, 2, 1])));
console.log(benchMark('findOddV3', () => findOddV3([1, 2, 1])));
// https://gemini.google.com/u/0/app/2b90ba7a0025e184?usp=dot_new
