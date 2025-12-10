import Customers from "../models/customers.js";

export const getAllCustomers = async (req, res) => {
  const data = await Customers.findAll();
  res.render("customers", { customers: data });
};

export const addCustomer = async (req, res) => {
  await Customers.create(req.body);
  res.redirect("/customers");
};

export const getCustomerById = async (req, res) => {
  const customer = await Customers.findOne({ where: { id: req.params.id } });
  res.render("editCustomer", { customer });
};

export const updateCustomer = async (req, res) => {
  await Customers.update(req.body, { where: { id: req.params.id } });
  res.redirect("/customers");
};

export const deleteCustomer = async (req, res) => {
  await Customers.destroy({ where: { id: req.params.id } });
  res.redirect("/customers");
};
