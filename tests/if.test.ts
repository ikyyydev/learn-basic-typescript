describe("If Statement", () => {
  it("should support in typescript", function () {
    const examValue = 90;

    if (examValue > 80) {
      console.log("Good");
    } else if (examValue > 60) {
      console.log("Not Bad");
    } else {
      console.log("Try Again");
    }
  });

  it("should support ternary operator", function () {
    const value = 90;
    const say = value >= 75 ? "Congratulation" : "Tru Again";
    console.log(say);
  });

  it("should support switch statement", function () {
    function sayHello(name: string): string {
      switch (name) {
        case "Rifki":
          return "Hello Rifki";
        case "Afandi":
          return "Hello Afandi";
        default:
          return "Hello";
      }
    }
  });
});
