const assets = require('../assets/sharpDarwinX64.ts').default;
const { loadSharpBinding } = require('./sharpBindingRuntime.cjs');

module.exports = loadSharpBinding(assets);
