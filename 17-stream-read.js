const {createReadStream} = require('fs')

const stream = createReadStream('./content/bigfile.txt', {
    highWaterMark: 9000,
    encoding: 'utf8' // this enables to read the content of the file
})

// streams extends EventEmitter
// default 64kb
// last buffer - remainder
// highWaterMark - control size
// const stream = createReadStream('./content/big.txt', { highWaterMark: 90000 })
// const stream = createReadStream('./content/big.txt', { encoding: 'utf8' }) 

stream.on('data', (result) => {
    console.log(result)
})

// If error happens
stream.on('error', (err)=>{
    console.error(err)
})