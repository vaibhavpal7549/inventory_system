const fs = require('fs');

console.log('Start');

fs.readFile('large.txt', 'utf8', (err, data) => {
    if (err) throw err;
    console.log('File Read Complete');
});

console.log('End');
