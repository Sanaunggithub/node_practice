const http = require('http')
const fs = require('fs')


// createReadStreams reads the file in chunks
// open event fires when the stream is ready to read
// pipe connects a Readable stream to a Writable stream.

http.createServer((req, res) =>{
    const fileStream = fs.createReadStream('./content/big.txt', 'utf8')
    fileStream.on('open', () =>{
        fileStream.pipe(res)
    })

    fileStream.on('error', (err) =>{
        res.end(err)
    })
}).listen(5000)