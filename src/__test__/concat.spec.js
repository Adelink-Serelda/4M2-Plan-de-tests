const { concat } = require("../concat");

test("It should return hello Test with input Hello and Test", () => {
  expect(concat("Hello", "Test")).toStrictEqual("Hello Test");
});
