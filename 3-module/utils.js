// CommonJS, every file in Node is module (by default)
// CommonJS is a module system used mainly in Node.js

const sayHi = (name) => {
  console.log(`Hello there, ${name}`);
};

// export default (Plain JS)
module.exports = sayHi;