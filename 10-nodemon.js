// npm i nodemon -D
// in package.json
// "scripts": {
//    "start": "node app.js", // npm start
//     "dev": "nodemon app.js", // npm run dev
//  },

// every time you edit and save app.js, nodemon will:
// Detect the change
// Restart the server automatically
const _ = require('lodash')
const items = [1, [2, [3, [4]]]]

const newItems = _.flattenDeep(items)
console.log(newItems)