const { performance } = require('node:perf_hooks');

// The React Native preset replaces `performance.now` with `jest.fn(Date.now)`. React calls it on
// every render, and the mock keeps every call, which runs a long benchmark out of memory. Swap in
// the real clock; `performance.measure` stays absent so React's dev-only user timing stays off.
globalThis.performance.now = () => performance.now();
