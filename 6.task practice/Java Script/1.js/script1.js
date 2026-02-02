const users = [
    { id: 1, name: 'Amit Kumar', email: 'amit@example.com' },
    { id: 2, name: 'Sumit Kumar', email: 'sumit@example.com' },
    { id: 3, name: 'Ami Kumar',  email: 'amit@example.com' },
    { id: 4, name: 'Raj Kumar',  email: 'raj@example.com' },
    { id: 5, name: 'Amit Kumar', email: 'amit@example.com' }
];

// Function to find duplicates by single or multiple keys
function getDuplicatesByKeys(arr, keys) {
    const map = {};
    const duplicates = [];

    arr.forEach(item => {
        // Create a combined key string using selected keys
        const combinedKey = keys.map(k => item[k]).join("|");

        if (map[combinedKey]) {
            duplicates.push(item);
        } else {
            map[combinedKey] = true;
        }
    });

    return duplicates;
}

// Example 1: Check duplicates by email
const duplicatesByEmail = getDuplicatesByKeys(users, ["email"]);
console.log("Duplicates by email:", duplicatesByEmail);

// Example 2: Check duplicates by name + email
const duplicatesByNameAndEmai
