describe("Loop", () => {
  it("should support for loop", function () {
    const names: string[] = ["Rifki", "Jaya", "Afandi"];

    for (let i = 0; i < names.length; i++) {
      console.log(names[i]);
    }

    for (const index in names) {
      console.log(names[index]);
    }

    for (const name of names) {
      console.log(name);
    }
  });

  it("should support while loop", function () {
    let counter = 10;
    while (counter < 10) {
      console.log(counter);
      counter++;
    }
  });

  it("should support do while loop", function () {
    let counter = 10;
    do {
      console.log(counter);
      counter++;
    } while (counter < 10);
  });

  it("should support break and continue", function () {
    do {
      let counter: number = 0;

      counter++;

      if (counter == 10) {
        break;
      }

      if (counter % 2 == 0) {
        continue;
      }
    } while (true);
  });
});
