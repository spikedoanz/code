const assets = require('../assets/sharpDarwinArm64.ts').default;
const { loadSharpBinding } = require('./sharpBindingRuntime.cjs');

module.exports = loadSharpBinding(assets);
