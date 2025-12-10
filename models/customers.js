import { conn, DataTypes } from "./connection.js";

const Customers = conn.define(
  "customers",
  {
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    phone: DataTypes.STRING,
  },
  {
    timestamps: false,
  }
);

export default Customers;

conn.sync().then(() => {
  console.log("Table customers synced");
});
