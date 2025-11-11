// //1-Masala//
// function rearrange(arr) {
//   arr.sort((a, b) => b - a);
//   let res = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (i % 2 === 0) res.push(arr[i / 2]);
//     else res.push(arr[arr.length - Math.ceil(i / 2)]);
//   }
//   return res;
// }
// let arr = [3, 1, 4, 1, 5, 9, 2];
// console.log(rearrange(arr));

// //2-Masala//
// function findUniqueWords(str) {
//   let words = str.split(' ');
//   let uniqueWords = new Set(words);
//   return Array.from(uniqueWords);
// }

// let str = "apple banana apple orange banana orange grape";
// console.log(findUniqueWords(str));

// //3-Masala//
// function findLongestWord(words){
//     let longestWord = "";
//     for(let word of words){
//         if(word.length > longestWord.length){
//             longestWord = word;
//         }
//     }
//     return longestWord;
// }
// let words = ["apple", "banana","grapefruit", "kiwi"];
// console.log(findLongestWord(words));

// I am doing alight lol its so fun

// //4-Masala//
// function multiString(str) {
//   let words = str.split(' ');
//   let result = words.map(word => word.repeat(3)).join(' ');
//   return result;
// }
// let str = "salom";
// console.log(multiString(str));

// //5-Masala//
// function findCommonElements(arr1, arr2) {
//   let set1 = new Set(arr1);
//   let commonElements = arr2.filter(item => set1.has(item));
//   return commonElements;
// }
// let arr1 = [1, 2, 3, 4, 5];
// let arr2 = [4, 5, 6, 7, 8];
// console.log(findCommonElements(arr1, arr2));