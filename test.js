const CaseTransformer = require('./index.js');

console.log('Testing Case Transformer Package');
console.log('================================');

const testString = "Hello World Example";

console.log(`Original: "${testString}"`);
console.log(`camelCase: "${CaseTransformer.toCamelCase(testString)}"`);
console.log(`kebab-case: "${CaseTransformer.toKebabCase(testString)}"`);
console.log(`snake_case: "${CaseTransformer.toSnakeCase(testString)}"`);

console.log('All tests completed!');