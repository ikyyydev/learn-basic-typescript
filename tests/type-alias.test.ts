import { Category, Product } from "../src/type-alias";

describe("Type Alias", function () {
  it("shouold support in typescript", function () {
    const category: Category = {
      id: "1",
      name: "Rifki",
    };

    const product: Product = {
      id: "1",
      name: "Samsung A14",
      price: 10000000,
      category: category,
    };

    console.info(category);
    console.info(product);
  });
});
