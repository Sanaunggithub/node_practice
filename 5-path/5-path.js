const path = require('path')

// console.log(path.sep);

// don't need / between segments because
// path.join() will automatically add the slashes between segments 
// and removes any duplicate slashes.
const filePath = path.join('/content', 'subfolder', 'test.txt')
// console.log(filePath);

const base = path.basename(filePath)
// console.log(base); test.txt

const absolutPath = path.resolve(__dirname, '/content', 'subfolder', 'test.txt')
console.log(absolutPath);


