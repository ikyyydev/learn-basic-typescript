describe("Object", () => {
  it("should support ijn typescript", function () {
    const person: { id: string; name: string; hobbies?: string } = {
      id: "1",
      name: "Rifki",
    };

    console.info(person);

    (person.id = "2"), (person.name = "Afandi"), console.info(person);
  });
});
