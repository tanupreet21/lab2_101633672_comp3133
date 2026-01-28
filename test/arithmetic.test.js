/**
 * install mocha: npm i mocha
 * 
 * put the file containing test cases under the test folder
 * use extension filename.test.js
 * 
 * to execute - npx mocha ./test/arithmetic.test.js
 * or change package.json
 * "scripts": {
    "test": "mocha --reporter spec"
  }
 *  and use npm test
 */
const assert = require('assert');
const ArithmeticOps = require('../ArithmeticOps');
const { describe } = require('mocha');

describe("Validating ArithmeticOps class", () => {
    // mention all the test cases to run

    it("square of (3) should return 9", () => {
        assert.equal(ArithmeticOps.square(3), 9)
    })

    it("square of (12) should return 144", () => {
        assert.equal(ArithmeticOps.square(12), 144)
    })

    it("square of (4) should NOT return 8", () => {
        assert.notEqual(ArithmeticOps.square(4), 8)
    })

    it("percentage of (20, 100) should return 20", () => {
        assert.equal(ArithmeticOps.percentage(20, 100), 20)
    })

    it("percentage of (20, 50) should NOT return 15", () => {
        assert.notEqual(ArithmeticOps.percentage(20, 50), 15)
    })

    // this test will fail
    it("percentage of (10, 50) should return 15", () => {
        assert.equal(ArithmeticOps.percentage(10, 50), 15)
    })
})

