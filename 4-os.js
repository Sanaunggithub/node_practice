const { log } = require('console');
const os = require('os')
const user = os.userInfo()

// info about current user
console.log(user);

// the system uptime in second
console.log(`The system Uptime is ${os.uptime()} seconds`)

const currentOS = {
    name: os.type(),
    relase: os.release(),
    totalMemory: os.totalmem(),
    freeMemory: os.freemem()
}

console.log(currentOS);
