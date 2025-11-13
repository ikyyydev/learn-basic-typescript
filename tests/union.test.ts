describe("Union Type", function () {
  it("should support in typescript", function () {
    let sample: string | number | boolean = "Rifki";

    console.info(sample);

    sample = 10;
    console.info(sample);

    sample = true;
    console.info(sample);
  });

  it("shoould support in typescript", function () {
    function process(value: number | string | boolean) {
      if (typeof value === "string") {
        return value.toUpperCase();
      } else if (typeof value === "number") {
        return value + 2;
      } else {
        return !value;
      }
    }

    expect(process("Eko")).toBe("EKO");
    expect(process(10)).toBe(12);
    expect(process(true)).toBe(false);
  });
});
