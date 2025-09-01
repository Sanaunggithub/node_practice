// file reading
const {readFileSync, writeFileSync} = require('fs')

// default is utf8
const first = readFileSync('./content/first.txt', 'utf8')
const second = readFileSync('./content/second.txt', 'utf8')

console.log(first);
console.log(second);

// file writing
writeFileSync(
    './content/result.txt',
    `Here is the result: ${first} ${second}`
)

// appending
writeFileSync(
    './content/result.txt',
    `My favourite food is mango`,
    {flag: 'a'}
)