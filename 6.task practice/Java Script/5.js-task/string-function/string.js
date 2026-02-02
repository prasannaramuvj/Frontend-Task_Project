// 1. String length
let str1 = "Hello World";
console.log(str1.length); 
// Output: 11 → "Hello World" has 11 characters (including space)


// 2. charAt()
let str2 = "JavaScript";
console.log(str2.charAt(4)); 
// Output: S → character at index 4 is "S" (index starts at 0)


// 3. charCodeAt()
let str3 = "ABC";
console.log(str3.charCodeAt(0)); 
// Output: 65 → Unicode (ASCII) value of 'A' is 65


// 4. codePointAt()
let str4 = "😀";
console.log(str4.codePointAt(0)); 
// Output: 128512 → Unicode code point of 😀


// 5. concat()
let str5a = "Hello";
let str5b = " World";
console.log(str5a.concat(str5b)); 
// Output: "Hello World" → combines two strings


// 6. at()
let str6 = "Hello";
console.log(str6.at(1));  
// Output: e → character at index 1
console.log(str6.at(-1)); 
// Output: o → last character using negative index


// 7. String [ ] (bracket notation)
let str7 = "Hello";
console.log(str7[0]); 
// Output: H → character at index 0


// 8. slice()
let str8 = "JavaScript";
console.log(str8.slice(0, 4)); 
// Output: "Java" → extracts from index 0 to 3
console.log(str8.slice(-6)); 
// Output: "Script" → extracts last 6 characters


// 9. substring()
let str9 = "Hello World";
console.log(str9.substring(0, 5)); 
// Output: Hello → extracts index 0 to 4
console.log(str9.substring(6)); 
// Output: World → from index 6 to end


// 10. substr() (deprecated but works)
let str10 = "JavaScript";
console.log(str10.substr(4, 6)); 
// Output: Script → from index 4, take 6 chars


// 11. toUpperCase()
let str11 = "hello";
console.log(str11.toUpperCase()); 
// Output: HELLO


// 12. toLowerCase()
let str12 = "HELLO";
console.log(str12.toLowerCase()); 
// Output: hello


// 13. isWellFormed()
let str13 = "hello";
console.log(str13.isWellFormed()); 
// Output: true → string is valid UTF-16
let broken = "\uD800"; // unpaired surrogate
console.log(broken.isWellFormed());
// Output: false


// 14. toWellFormed()
let str14 = "\uD800"; // broken surrogate
console.log(str14.toWellFormed());
// Output: � → replaces broken surrogate with replacement char


// 15. trim()
let str15 = "   hello   ";
console.log(str15.trim()); 
// Output: "hello" → removes spaces at both ends


// 16. trimStart()
let str16 = "   hello";
console.log(str16.trimStart()); 
// Output: "hello" → removes spaces at start


// 17. trimEnd()
let str17 = "hello   ";
console.log(str17.trimEnd()); 
// Output: "hello" → removes spaces at end


// 18. padStart()
let str18 = "5";
console.log(str18.padStart(3, "0")); 
// Output: "005" → adds "0" until length = 3


// 19. padEnd()
let str19 = "5";
console.log(str19.padEnd(3, "0")); 
// Output: "500" → adds "0" at end until length = 3


// 20. repeat()
let str20 = "ha";
console.log(str20.repeat(3)); 
// Output: "hahaha" → repeats string 3 times


// 21. replace()
let str21 = "Hello World";
console.log(str21.replace("World", "JS")); 
// Output: "Hello JS" → replaces first match


// 22. replaceAll()
let str22 = "apple apple apple";
console.log(str22.replaceAll("apple", "banana")); 
// Output: "banana banana banana" → replaces all matches


// 23. split()
let str23 = "a,b,c,d";
console.log(str23.split(",")); 
// Output: ["a", "b", "c", "d"] → splits by comma
