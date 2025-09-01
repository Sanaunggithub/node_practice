const names = require('./name');
// OR: const { san, momina } = require('./name');
const sayHi = require('./utils');

sayHi(names.san);
sayHi(names.momina);
sayHi('Harry')