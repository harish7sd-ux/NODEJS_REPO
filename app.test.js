const { add } = require('./app');

test('adds 10 + 20 correctly', () => {
    expect(add(10, 20)).toBe(30);
});
