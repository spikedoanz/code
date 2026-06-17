const assets = require('../assets/sharpLinuxX64.ts').default;
const { loadSharpBinding } = require('./sharpBindingRuntime.cjs');

module.exports = loadSharpBinding(assets);
