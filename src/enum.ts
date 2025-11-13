export enum CustomerType {
  REGULER = "REGGULER",
  GOLD = " GOLD",
  PLATINUM = "PLATINUM",
}

export type Customer = {
  id: number;
  name: string;
  type: CustomerType;
};
