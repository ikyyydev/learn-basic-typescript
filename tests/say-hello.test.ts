import { sayHello } from "../src/say-hello";

describe("sayHello", function () {
  it("should say Hello Rifki", function () {
    expect(sayHello("Rifki")).toBe("Hello Rifki!");
  });
});
