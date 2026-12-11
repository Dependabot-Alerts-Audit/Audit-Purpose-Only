const _ = require("lodash");

const userInput = "Hello";
const template = _.template("<%= value %>");
const result = template({ value: userInput });

console.log(result);
