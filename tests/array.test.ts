describe("Array", function () {
  it("should same with javascript", function () {
    const names: string[] = ["Rifki", "Helmi", "Alfin"];
    const values: number[] = [1, 2, 3];

    console.info(names);
    console.info(values);
  });

  it("should support readonly array", function () {
    const hobbies: ReadonlyArray<string> = ["Membaca", "Menulis"];

    console.info(hobbies);
    console.info(hobbies[0]);
    console.info(hobbies[1]);

    // hobbies[0] = "Bermain game";
  });

  it("should support tuple", function () {
    const person: readonly [string, string, number] = ["Rifki", "Afandi", 18];

    console.info(person);

    console.info(person[0]);
    console.info(person[1]);
    console.info(person[2]);
  });
});
