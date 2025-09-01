const EventEmitter = require('events')
const customEmitter = new EventEmitter()

// on and emit methods
// on - listen for an event
// emit - emit an event
// the order matters

customEmitter.on('hehe', (name, id) =>{
    console.log(`data recieved user ${name} with id:${id}`)
})

customEmitter.on('hehe', () =>{
    console.log('some other logic here')
})

customEmitter.emit('hehe' , 'San', '24')