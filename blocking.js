const fs = require('fs');

console.log('Start');

const data = fs.readFileSync('large.txt', 'utf8');

console.log('File Read Complete');

console.log('End');
