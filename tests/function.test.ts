describe("Function", () => {
  it("should support in typescript", function () {
    function sayHello(name: string): string {
      return `Hello ${name}`;
    }

    expect(sayHello("Rifki")).toBe("Hello Rifki");

    function printHello(name: string): void {
      console.log(`Hello ${name}`);
    }

    printHello("Rifki");
  });

  it("it should support default value", function () {
    function sayHello(name: string = "Guest"): string {
      return `Hello ${name}`;
    }

    expect(sayHello()).toBe("Hello Guest");
    expect(sayHello("Rifki")).toBe("Hello Rifki");
  });

  it("should support rest parameters", function () {
    function sum(...values: number[]): number {
      let total = 0;
      for (const value of values) {
        total += value;
      }

      return total;
    }

    expect(sum(1, 2, 3, 4, 5)).toBe(15);
  });

  it("should support optional parameter", function () {
    function sayHello(firstName: string, lastName?: string): string {
      if (lastName) {
        return `Hello ${firstName} ${lastName}`;
      } else {
        return `Hello ${firstName}`;
      }
    }

    expect(sayHello("Rifki")).toBe("Hello Rifki");
    expect(sayHello("Rifki", "Afandi")).toBe("Hello Rifki Afandi");
  });

  it("should support function overloading", function () {
    function callMe(value: string): string;
    function callMe(value: number): number;
    function callMe(value: any): any {
      if (typeof value === "number") {
        return value * 10;
      } else if (typeof value === "string") {
        return value.toUpperCase();
      }
    }

    expect(callMe(10)).toBe(100);
    expect(callMe("Rifki")).toBe("RIFKI");
  });

  it("should support function as parameter", function () {
    function sayHello(name: string, filter: (name: string) => string): string {
      return `Hello ${filter(name)}`;
    }

    function toUpper(name: string): string {
      return name.toUpperCase();
    }

    expect(sayHello("Rifki", toUpper)).toBe("Hello RIFKI");
    expect(
      sayHello("Rifki", function (name: string): string {
        return name.toUpperCase();
      })
    ).toBe("Hello RIFKI");
    expect(
      sayHello("Rifki", (name: string): string => name.toUpperCase())
    ).toBe("Hello RIFKI");
  });
});
