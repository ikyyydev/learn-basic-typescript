describe("Any", function () {
  it("should support in typescript", function () {
    const person: any = {
      id: 1,
      name: "Rifki",
      age: 17,
    };

    person.age = 18;
    person.address = "Tegal";

    console.info(person);
  });
});
