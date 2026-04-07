const { validateEmail, validatePassword } = require('./LoginScreen');

test('Unit-test: валідація пошти', () => {
  expect(validateEmail('test@example.com')).toBe(true);
  expect(validateEmail('invalid')).toBe(false);
});

test('Unit-test: довжина пароля', () => {
  expect(validatePassword('123456')).toBe(true);
  expect(validatePassword('123')).toBe(false);
});