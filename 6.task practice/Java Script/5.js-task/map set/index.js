// ================== SET ==================
// Set => A collection of unique values (no duplicates).

const mySet = new Set();

// add(value) => Adds a new value to the Set.
mySet.add(10);
mySet.add(20);
mySet.add(30);
mySet.add(20); // Duplicate ignored
console.log("Set after add:", mySet); // {10, 20, 30}

// has(value) => Checks if the value exists in the Set.
console.log("Set has 20:", mySet.has(20)); // true
console.log("Set has 50:", mySet.has(50)); // false

// delete(value) => Removes a value from the Set.
mySet.delete(10);
console.log("Set after delete 10:", mySet); // {20, 30}

// size => Returns the number of values in the Set.
console.log("Set size:", mySet.size); // 2

// forEach(callback) => Executes a function for each value.
mySet.forEach(value => console.log("Iterating Set value:", value));

// keys(), values() => Returns an iterator of values (same for Set).
console.log("Set keys:", [...mySet.keys()]);   // [20, 30]
console.log("Set values:", [...mySet.values()]); // [20, 30]

// entries() => Returns [value, value] pairs (for compatibility with Map).
console.log("Set entries:", [...mySet.entries()]); // [[20,20],[30,30]]

// clear() => Removes all values from the Set.
mySet.clear();
console.log("Set after clear:", mySet); // {}


// ================== MAP ==================
// Map => A collection of key-value pairs (keys can be any type).

const myMap = new Map();

// set(key, value) => Adds/updates an entry.
myMap.set("name", "Alice");
myMap.set("age", 25);
myMap.set("city", "Chennai");
console.log("Map after set:", myMap); 
// {"name"=>"Alice", "age"=>25, "city"=>"Chennai"}

// get(key) => Retrieves the value for the given key.
console.log("Map get name:", myMap.get("name")); // Alice

// has(key) => Checks if the key exists.
console.log("Map has age:", myMap.has("age")); // true
console.log("Map has salary:", myMap.has("salary")); // false

// delete(key) => Removes an entry by key.
myMap.delete("age");
console.log("Map after delete age:", myMap); 
// {"name"=>"Alice", "city"=>"Chennai"}

// size => Returns the number of entries in the Map.
console.log("Map size:", myMap.size); // 2

// forEach(callback) => Executes a function for each [key, value].
myMap.forEach((value, key) => {
  console.log(`Iterating Map key=${key}, value=${value}`);
});

// keys() => Returns an iterator of keys.
console.log("Map keys:", [...myMap.keys()]); // ["name", "city"]

// values() => Returns an iterator of values.
console.log("Map values:", [...myMap.values()]); // ["Alice", "Chennai"]

// entries() => Returns an iterator of [key, value] pairs.
console.log("Map entries:", [...myMap.entries()]); 
// [["name","Alice"],["city","Chennai"]]

// clear() => Removes all entries.
myMap.clear();
console.log("Map after clear:", myMap); // {}
