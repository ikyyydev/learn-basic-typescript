import { Employee, Manager } from "../src/employee";
import { Person } from "../src/person";
import { Seller } from "../src/seller";

describe("Interface", () => {
  it("should support in typescript", function () {
    const seller: Seller = {
      id: 1,
      name: "Rifki",
      address: "Tegal",
      nib: "113131212",
      npwp: "1383711",
    };

    console.info(seller);
    seller.name = "Afandi";
  });

  it("should support function interface", function () {
    interface addFunction {
      (value1: number, value2: number): number;
    }

    const add: addFunction = (value1: number, value2: number): number => {
      return value1 + value2;
    };

    expect(add(2, 3)).toBe(5);
  });

  it("support indexable interface", function () {
    interface StringArray {
      [index: number]: string;
    }

    const names: StringArray = ["Rifki", "Jaya", "Afandi"];
    console.info(names);
  });

  it("should support indexabel interface for non number index", function () {
    interface StringDictionary {
      [key: string]: String;
    }

    const dictionary: StringDictionary = {
      name: "Rifki",
      address: "Tegal",
    };

    expect(dictionary["name"]).toBe("Rifki");
    expect(dictionary["address"]).toBe("Tegal");
  });

  it("should support extends interface", function () {
    const employee: Employee = {
      id: "1",
      name: "Rifki",
      division: "IT",
    };

    console.info(employee);

    const manager: Manager = {
      id: "2",
      name: "Helmi",
      division: "IT",
      numberOfEmployees: 10,
    };

    console.info(manager);
  });

  it("should support function in interface", function () {
    const person: Person = {
      name: "Rifki",
      sayHello: function (name: string): string {
        return `Hello ${name}, my name is ${this.name}`;
      },
    };
  });

  it("should support intersection types", function () {
    interface hasId {
      id: String;
    }

    interface hasName {
      name: string;
    }

    type Domain = hasId & hasName;

    const domain: Domain = {
      id: "1",
      name: "Rifki",
    };

    console.info(domain);
  });

  it("should support type assertion", function () {
    const person: any = {
      name: "Rifki",
      age: 18,
    };

    const person2: Person = person as Person;
  });
});
