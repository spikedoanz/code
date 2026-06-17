const assets = require('../assets/sharpLinuxMuslX64.ts').default;
const { loadSharpBinding } = require('./sharpBindingRuntime.cjs');

module.exports = loadSharpBinding(assets);
