const {readFile, writeFile} = require('fs').promises

const start = async() =>{
    try{
        const first = await readFile('./content/first.txt','utf8') // since using promises on fs, have to use await
        const second = await readFile('./content/second.txt','utf8')

        await writeFile('./hehe.txt', `This is cool ${first} ${second}` ,{flag: 'a'})
    }
    catch (error)
    {
        console.error(error);
        
    }
}

start()